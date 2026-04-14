"use client";
// components/chat/ChatInterface.tsx
import React, { useRef, useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import useChatWebSocket from "@/hooks/useChatWebSocket";
import { MessageList, MessageInput } from "@/components/syncai/chat";

const ChatInterface: React.FC = () => {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const [isAtBottom, setIsAtBottom] = useState(true);
  const [viewedMessageIds, setViewedMessageIds] = useState<Set<string>>(
    new Set()
  );
  // Flag to prevent auto-scrolling after loading older messages
  const loadingOlderRef = useRef(false);
  // Track previous message count to detect new messages
  const prevMessageCountRef = useRef(0);

  const {
    messages,
    isTyping,
    unreadCount,
    hasMoreMessages,
    sendMessage,
    markMessagesAsRead,
    loadMoreMessages,
  } = useChatWebSocket();

  const [isLoadingOlderMessages, setIsLoadingOlderMessages] = useState(false);

  // Function to handle loading older messages
  const handleLoadMoreMessages = async () => {
    if (isLoadingOlderMessages || !messagesContainerRef.current) return;

    setIsLoadingOlderMessages(true);
    loadingOlderRef.current = true;

    // Store current position information
    const scrollContainer = messagesContainerRef.current;
    const oldHeight = scrollContainer.scrollHeight;

    // Load the messages
    loadMoreMessages();

    // Wait for new messages to be added
    setTimeout(() => {
      if (messagesContainerRef.current) {
        const newHeight = messagesContainerRef.current.scrollHeight;
        const heightDiff = newHeight - oldHeight;
        messagesContainerRef.current.scrollTop = heightDiff;
      }
      setIsLoadingOlderMessages(false);

      // Keep the flag true for a bit longer to prevent auto-scrolling
      setTimeout(() => {
        loadingOlderRef.current = false;
      }, 500);
    }, 100);
  };

  // When a new message arrives
  useEffect(() => {
    if (
      messages.length > prevMessageCountRef.current &&
      !loadingOlderRef.current
    ) {
      const newestMessage = messages[messages.length - 1];

      // Auto-scroll for user messages
      if (newestMessage?.sender === "user") {
        setTimeout(() => {
          messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
          setIsAtBottom(true);
        }, 100);
      }
      // For AI messages, auto-scroll only if at bottom
      else if (isAtBottom) {
        // Mark new AI message as read if at bottom
        if (newestMessage?.sender === "ai") {
          markMessagesAsRead([newestMessage.id]);
        }

        setTimeout(() => {
          messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
    prevMessageCountRef.current = messages.length;
  }, [messages, isAtBottom, markMessagesAsRead]);

  // Auto-scroll when typing indicator appears if we're at the bottom
  useEffect(() => {
    if (isTyping && isAtBottom && !loadingOlderRef.current) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [isTyping, isAtBottom]);

  // Handle scroll events to detect when user reaches bottom
  const handleScroll = () => {
    if (!messagesContainerRef.current) return;

    const { scrollTop, scrollHeight, clientHeight } =
      messagesContainerRef.current;
    const isBottom = scrollTop + clientHeight >= scrollHeight - 20; // 20px threshold

    setIsAtBottom(isBottom);

    if (isBottom) {
      markVisibleMessagesAsRead();
    }
  };

  // Function to mark visible messages as read
  const markVisibleMessagesAsRead = () => {
    if (!messagesContainerRef.current || !isAtBottom) return;

    // Find AI messages that are unread and not already in viewedMessageIds
    const unreadAiMessages = messages.filter(
      (msg) =>
        msg.sender === "ai" && !msg.read_status && !viewedMessageIds.has(msg.id)
    );

    if (unreadAiMessages.length > 0) {
      const messageIds = unreadAiMessages.map((msg) => msg.id);
      markMessagesAsRead(messageIds);

      // Update viewed message IDs set
      const newViewedIds = new Set(viewedMessageIds);
      messageIds.forEach((id) => newViewedIds.add(id));
      setViewedMessageIds(newViewedIds);
    }
  };

  const handleSendMessage = (text: string) => {
    sendMessage(text);
    // Force scroll to bottom when user sends a message
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      setIsAtBottom(true);
    }, 50);
  };

  // Scroll to bottom handler for unread indicator
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    setIsAtBottom(true);
  };

  // Handle message visibility for individual messages
  const handleMessageInView = (messageId: string) => {
    if (!viewedMessageIds.has(messageId)) {
      markMessagesAsRead([messageId]);

      // Update viewed message IDs
      setViewedMessageIds((prev) => new Set(prev).add(messageId));
    }
  };

  return (
    <div
      className="flex flex-col h-full bg-transparent md:pb-0 pb-16 relative"
      ref={messagesContainerRef}
      onScroll={handleScroll}
    >
      {/* Unread message indicator */}
      {unreadCount > 0 && !isAtBottom && (
        <div
          className="absolute bottom-20 right-4 z-10 bg-slate-900 border border-slate-800 text-white px-3 py-2 rounded-full shadow-md cursor-pointer flex items-center space-x-1 hover:bg-emerald-600 transition-colors"
          onClick={scrollToBottom}
        >
          <MessageCircle size={16} />
          <span>{unreadCount}</span>
        </div>
      )}

      {/* Chat messages */}
      <MessageList
        messages={messages}
        isTyping={isTyping}
        hasMoreMessages={hasMoreMessages}
        onLoadMore={handleLoadMoreMessages}
        onMarkAsRead={handleMessageInView}
        loadingOlderMessages={isLoadingOlderMessages}
        messagesEndRef={messagesEndRef as React.RefObject<HTMLDivElement>}
      />

      {/* Message input */}
      <MessageInput onSendMessage={handleSendMessage} disabled={false} />
    </div>
  );
};

export default ChatInterface;
