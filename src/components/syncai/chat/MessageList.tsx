// MessageList.tsx - fixed version
import React, { useRef, useEffect } from "react";
import { Message } from "@/hooks/useChatWebSocket";
import MessageItem from "./MessageItem";
import DateSeparator from "./DateSeparator";
import TypingIndicator from "./TypingIndicator";
import LoadMoreButton from "./LoadMoreButton";
import { groupMessagesByDate } from "@/utils/chatUtils";

interface MessageListProps {
  messages: Message[];
  isTyping: boolean;
  hasMoreMessages: boolean;
  onLoadMore: () => void;
  onMarkAsRead: (messageId: string) => void;
  loadingOlderMessages?: boolean;
  messagesEndRef?: React.RefObject<HTMLDivElement>;
}

const MessageList: React.FC<MessageListProps> = ({
  messages,
  isTyping,
  hasMoreMessages,
  onLoadMore,
  onMarkAsRead,
  loadingOlderMessages = false,
  messagesEndRef,
}) => {
  // Handle message visibility for read status
  const handleMessageInView = (messageId: string) => {
    onMarkAsRead(messageId);
  };

  // Group messages by date
  const messageGroups = groupMessagesByDate(messages);

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">
      {/* Load more button */}
      {hasMoreMessages && (
        <LoadMoreButton onClick={onLoadMore} isLoading={loadingOlderMessages} />
      )}

      {/* Message groups with date separators */}
      {messageGroups.map((group) => (
        <React.Fragment key={group.date.toISOString()}>
          <DateSeparator date={group.date} />
          <div className="space-y-4">
            {group.messages.map((message: Message) => (
              <MessageItem
                key={message.id}
                message={message}
                onInView={handleMessageInView}
              />
            ))}
          </div>
        </React.Fragment>
      ))}

      {/* Typing indicator */}
      {isTyping && <TypingIndicator />}

      <div ref={messagesEndRef} />
    </div>
  );
};

export default MessageList;
