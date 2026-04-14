// hooks/useChatWebSocket.ts
import { useState, useEffect, useCallback, useRef } from "react";
import { createClient } from "@/lib/supabase/client";

export type Message = {
  id: string;
  content: string;
  sender: "user" | "ai";
  timestamp: Date;
  sessionId?: string;
  read_status?: boolean;
};

type WebSocketHookReturn = {
  messages: Message[];
  isTyping: boolean;
  unreadCount: number;
  hasMoreMessages: boolean; // We'll determine this based on response length
  currentSessionId: string | null;
  sendMessage: (content: string) => void;
  markMessagesAsRead: (messageIds: string[]) => void;
  loadMoreMessages: () => void;
  pendingReadMessages: string[];
};

export const useChatWebSocket = (): WebSocketHookReturn => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [hasMoreMessages, setHasMoreMessages] = useState(false);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [pendingReadMessages, setPendingReadMessages] = useState<string[]>([]);

  // For pagination
  const loadingMoreRef = useRef(false);
  const messagePageSizeRef = useRef(20); // Default page size
  const noMoreMessagesRef = useRef(false);

  // WebSocket references
  const socketRef = useRef<WebSocket | null>(null);
  const markReadSocketRef = useRef<WebSocket | null>(null);
  const loadMoreSocketRef = useRef<WebSocket | null>(null);

  // Socket state tracking
  const markReadSocketReadyRef = useRef<boolean>(false);

  // Set up WebSocket connections
  useEffect(() => {
    const supabase = createClient();
    let isActive = true; // Track if this effect is still active

    const setupWebSockets = async () => {
      try {
        const { data } = await supabase.auth.getSession();

        if (data?.session?.access_token && isActive) {
          const token = data.session.access_token;

          // Close existing connections
          if (socketRef.current) socketRef.current.close();
          if (markReadSocketRef.current) markReadSocketRef.current.close();
          if (loadMoreSocketRef.current) loadMoreSocketRef.current.close();

          // Set socket ready states to false initially
          markReadSocketReadyRef.current = false;

          // Create main WebSocket connection
          const ws = new WebSocket(
            `${process.env.NEXT_PUBLIC_WEBSOCKET_URL}/api/chat?token=${token}`
          );

          ws.onopen = () => {
            console.log("Main WebSocket connected");
          };

          ws.onmessage = (event) => {
            try {
              const data = JSON.parse(event.data);
              console.log("WebSocket received data:", data);

              // Set current session ID if not already set
              if (data.session_id && !currentSessionId && isActive) {
                setCurrentSessionId(data.session_id);
              }

              // Handle different message types
              if (data.type === "chat_history" && isActive) {
                // Process message history
                const historyMessages: Message[] = data.messages.map(
                  (msg: {
                    id: string;
                    content: any;
                    role: string;
                    created_at: string | number | Date;
                    session_id: string;
                    read_status?: boolean;
                  }) => {
                    // Ensure valid date for timestamp
                    let timestamp;
                    try {
                      timestamp = new Date(msg.created_at);
                      if (isNaN(timestamp.getTime())) {
                        console.warn("Invalid timestamp:", msg.created_at);
                        timestamp = new Date();
                      }
                    } catch (error) {
                      console.error(
                        "Error parsing date:",
                        msg.created_at,
                        error
                      );
                      timestamp = new Date();
                    }

                    return {
                      id: msg.id || Date.now().toString(),
                      content: msg.content,
                      sender: msg.role === "assistant" ? "ai" : "user",
                      timestamp: timestamp,
                      sessionId: msg.session_id,
                      read_status: msg.read_status || false,
                    };
                  }
                );
                console.log("Received chat history:", historyMessages);

                // Count unread messages
                const unreadMessages = historyMessages.filter(
                  (msg) => msg.sender === "ai" && !msg.read_status
                );
                setUnreadCount(unreadMessages.length);
                // Sort messages so newest appear at the bottom
                historyMessages.sort((a, b) => {
                  // First compare by timestamp
                  const timeComparison =
                    a.timestamp.getTime() - b.timestamp.getTime();

                  // If timestamps are the same, use message ID as secondary sort key
                  if (timeComparison === 0) {
                    return a.id.localeCompare(b.id);
                  }

                  return timeComparison;
                });
                setMessages(historyMessages);

                // Determine if we might have more messages
                // If we received the expected amount, there might be more
                setHasMoreMessages(
                  historyMessages.length >= messagePageSizeRef.current
                );
              } else if (
                data.type === "proactive_message" ||
                data.type === "message" ||
                (!data.type && isActive)
              ) {
                console.log("Received message from SyncAI:", data.content);

                const aiMessage: Message = {
                  id: data.id || Date.now().toString(),
                  content: data.content,
                  sender: "ai",
                  timestamp: new Date(data.timestamp || Date.now()),
                  sessionId: data.session_id,
                  read_status: false,
                };

                setMessages((prev) => [...prev, aiMessage]);
                setUnreadCount((prev) => prev + 1);
                setIsTyping(false);
              } else if (data.type === "unread_count" && isActive) {
                // Update unread count from server
                setUnreadCount(data.count);
              }
            } catch (error) {
              console.error(
                "Error processing WebSocket message:",
                error,
                event.data
              );
            }
          };

          ws.onerror = (error) => {
            console.error("WebSocket error:", error);
            setIsTyping(false);
            if (isActive) {
              setTimeout(setupWebSockets, 5000); // Retry connection after 5 seconds
            }
          };

          ws.onclose = () => {
            console.log("WebSocket disconnected");
            setIsTyping(false);
          };

          socketRef.current = ws;

          // Create mark-read WebSocket connection
          const markReadWs = new WebSocket(
            `${process.env.NEXT_PUBLIC_WEBSOCKET_URL}/api/chat/mark-read?token=${token}`
          );

          markReadWs.onopen = () => {
            console.log("Mark-read WebSocket connected");
            markReadSocketReadyRef.current = true;

            // Process any pending messages
            if (isActive && pendingReadMessages.length > 0) {
              markReadWs.send(
                JSON.stringify({ message_ids: [...pendingReadMessages] })
              );
              setPendingReadMessages([]);
            }
          };

          markReadWs.onmessage = (event) => {
            try {
              const data = JSON.parse(event.data);
              console.log("Mark-read response:", data);
            } catch (error) {
              console.error("Error processing mark-read message:", error);
            }
          };

          markReadWs.onclose = () => {
            console.log("Mark-read WebSocket disconnected");
            markReadSocketReadyRef.current = false;
          };

          markReadSocketRef.current = markReadWs;

          // Create load-more WebSocket connection
          const loadMoreWs = new WebSocket(
            `${process.env.NEXT_PUBLIC_WEBSOCKET_URL}/api/chat/load-more?token=${token}`
          );

          loadMoreWs.onopen = () => {
            console.log("Load-more WebSocket connected");
          };

          loadMoreWs.onmessage = (event) => {
            try {
              const data = JSON.parse(event.data);
              console.log("Load-more received data:", data);

              // Reset loading flag regardless of outcome
              loadingMoreRef.current = false;

              if (data.type === "older_messages" && isActive) {
                const olderMessages: Message[] = data.messages.map(
                  (msg: {
                    id: string;
                    content: any;
                    role: string;
                    created_at: string | number | Date;
                    session_id: string;
                    read_status?: boolean;
                  }) => {
                    let timestamp;
                    try {
                      timestamp = new Date(msg.created_at);
                      if (isNaN(timestamp.getTime())) {
                        timestamp = new Date();
                      }
                    } catch (error) {
                      timestamp = new Date();
                    }

                    return {
                      id: msg.id || Date.now().toString(),
                      content: msg.content,
                      sender: msg.role === "assistant" ? "ai" : "user",
                      timestamp: timestamp,
                      sessionId: msg.session_id,
                      read_status: msg.read_status || false,
                    };
                  }
                );

                // Determine if we might have more messages based on response length
                // If we got fewer messages than requested, we've likely reached the end
                if (olderMessages.length < messagePageSizeRef.current) {
                  setHasMoreMessages(false);
                  noMoreMessagesRef.current = true;
                } else {
                  setHasMoreMessages(true);
                }
                // Sort them chronologically first
                olderMessages.sort(
                  (a, b) => a.timestamp.getTime() - b.timestamp.getTime()
                );
                // Only update if we actually got messages
                if (olderMessages.length > 0) {
                  // Important: Preserve scroll position when adding older messages
                  setMessages((prev) => [...olderMessages, ...prev]);
                }
              }
            } catch (error) {
              console.error("Error processing load-more message:", error);
              loadingMoreRef.current = false;
            }
          };

          loadMoreSocketRef.current = loadMoreWs;
        }
      } catch (error) {
        console.error("Error setting up WebSockets:", error);
      }
    };

    setupWebSockets();

    // Cleanup function
    return () => {
      isActive = false;
      if (socketRef.current) socketRef.current.close();
      if (markReadSocketRef.current) markReadSocketRef.current.close();
      if (loadMoreSocketRef.current) loadMoreSocketRef.current.close();
    };
  }, []); // Only run once on component mount

  // Process pending read messages when socket connects or pendingReadMessages changes
  useEffect(() => {
    // Only process if we have pending messages and the socket is ready
    if (
      pendingReadMessages.length > 0 &&
      markReadSocketRef.current &&
      markReadSocketReadyRef.current
    ) {
      // Safely send unique message IDs
      const uniqueMessageIds = [...new Set(pendingReadMessages)];

      if (uniqueMessageIds.length > 0) {
        console.log(
          `Processing ${uniqueMessageIds.length} pending read messages`
        );
        markReadSocketRef.current.send(
          JSON.stringify({ message_ids: uniqueMessageIds })
        );
        // Clear the queue
        setPendingReadMessages([]);
      }
    }
  }, [pendingReadMessages]);

  // Send message via WebSocket
  const sendMessage = useCallback(
    (content: string) => {
      if (!content.trim() || !socketRef.current) return;

      // Add user message to UI
      const userMessage: Message = {
        id: Date.now().toString(),
        content: content,
        sender: "user",
        timestamp: new Date(),
        sessionId: currentSessionId || undefined,
        read_status: true, // User messages are always "read"
      };

      setMessages((prev) => [...prev, userMessage]);

      // Create message object
      const messageData = {
        content: content,
        session_id: currentSessionId,
      };

      // Send to backend via WebSocket
      socketRef.current.send(JSON.stringify(messageData));
      setIsTyping(true);
    },
    [socketRef.current, currentSessionId]
  );

  // Mark messages as read
  const markMessagesAsRead = useCallback(
    (messageIds: string[]) => {
      if (messageIds.length === 0) return;

      // Filter out already processed IDs to avoid duplicates
      const uniqueMessageIds = messageIds.filter((id) => {
        const existingMsg = messages.find((msg) => msg.id === id);
        return existingMsg && !existingMsg.read_status;
      });

      if (uniqueMessageIds.length === 0) return;

      // Update UI state immediately for responsiveness
      setMessages((prevMessages) =>
        prevMessages.map((msg) =>
          uniqueMessageIds.includes(msg.id)
            ? { ...msg, read_status: true }
            : msg
        )
      );

      // Update unread count
      setUnreadCount((prev) => Math.max(0, prev - uniqueMessageIds.length));

      // Send to server if socket is ready
      if (markReadSocketRef.current && markReadSocketReadyRef.current) {
        markReadSocketRef.current.send(
          JSON.stringify({ message_ids: uniqueMessageIds })
        );
        console.log(`Marked messages as read: ${uniqueMessageIds.join(", ")}`);
      } else {
        // Queue for later processing (avoid duplicates)
        setPendingReadMessages((prev) => {
          const allIds = [...prev, ...uniqueMessageIds];
          return [...new Set(allIds)]; // Remove duplicates
        });
        console.log(
          `Queued messages to be marked as read: ${uniqueMessageIds.join(", ")}`
        );
      }
    },
    [messages, markReadSocketRef.current]
  );

  const loadMoreMessages = useCallback(() => {
    if (
      !loadMoreSocketRef.current ||
      !currentSessionId ||
      loadingMoreRef.current ||
      noMoreMessagesRef.current
    )
      return;

    console.log("Loading older messages...");
    loadingMoreRef.current = true;

    loadMoreSocketRef.current.send(
      JSON.stringify({
        session_id: currentSessionId,
        offset: messages.length, // Current message count
        limit: messagePageSizeRef.current, // Load more messages
      })
    );
  }, [loadMoreSocketRef.current, currentSessionId, messages.length]);

  return {
    messages,
    isTyping,
    unreadCount,
    hasMoreMessages,
    currentSessionId,
    sendMessage,
    markMessagesAsRead,
    loadMoreMessages,
    pendingReadMessages,
  };
};

export default useChatWebSocket;
