// components/chat/MessageInput.tsx
import React, { useState, useRef, useEffect } from "react";
import { Send, Mic } from "lucide-react";
import EmojiPickerComponent from "./EmojiPicker";

interface MessageInputProps {
  onSendMessage: (message: string) => void;
  disabled?: boolean;
}

const MessageInput: React.FC<MessageInputProps> = ({
  onSendMessage,
  disabled = false,
}) => {
  const [inputMessage, setInputMessage] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea based on content
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.style.height = "24px";
      inputRef.current.style.height = `${inputRef.current.scrollHeight}px`;
    }
  }, [inputMessage]);

  // Handle textarea input including Enter key
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Handle emoji selection
  const handleEmojiSelect = (emoji: string) => {
    if (inputRef.current) {
      const cursorPosition = inputRef.current.selectionStart || 0;
      const textBeforeCursor = inputMessage.slice(0, cursorPosition);
      const textAfterCursor = inputMessage.slice(cursorPosition);

      setInputMessage(textBeforeCursor + emoji + textAfterCursor);

      // Focus back on input after selecting emoji
      setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.focus();
          const newCursorPosition = cursorPosition + emoji.length;
          inputRef.current.setSelectionRange(
            newCursorPosition,
            newCursorPosition
          );
        }
      }, 10);
    } else {
      setInputMessage(inputMessage + emoji);
    }
  };

  // Send message
  const handleSendMessage = () => {
    if (inputMessage.trim() === "" || disabled) return;

    onSendMessage(inputMessage);
    setInputMessage("");
  };

  return (
    <div className="pt-2 md:-mb-6 relative z-10 shrink-0">
      <div className="max-w-4xl mx-auto flex items-end gap-2 bg-[#F9F8F6]/80 rounded-2xl p-2.5 border border-slate-100/50 focus-within:border-emerald-500/30 focus-within:ring-2 focus-within:ring-emerald-500/10 focus-within:bg-white shadow-sm transition-all duration-300">
        {/* Emoji button */}
        <div className="shrink-0 h-9 flex items-center justify-center">
          <EmojiPickerComponent onEmojiSelect={handleEmojiSelect} />
        </div>

        <div className="flex-1 relative ml-1">
          <textarea
            ref={inputRef}
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="ASK SYNCAI ANYTHING..."
            className="w-full resize-none max-h-32 py-2 bg-transparent focus:outline-none text-slate-800 placeholder:text-slate-400 placeholder:text-[10px] placeholder:font-bold placeholder:tracking-[0.1em] placeholder:uppercase text-sm leading-relaxed"
            rows={1}
            disabled={disabled}
          />
        </div>

        <div className="h-9 flex items-center gap-1 shrink-0">
          {/* Voice chat button */}
          <div className="relative group flex items-center justify-center h-9">
            <button
              className="w-9 h-9 flex items-center justify-center text-slate-400 hover:text-emerald-600 transition-colors rounded-xl hover:bg-emerald-50"
              aria-label="Voice message (Coming Soon)"
              type="button"
            >
              <Mic size={18} />
            </button>
            <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[9px] font-bold tracking-widest uppercase py-1.5 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-md">
              Coming Soon
            </span>
          </div>

          <button
            onClick={handleSendMessage}
            disabled={inputMessage.trim() === "" || disabled}
            className={`w-9 h-9 flex items-center justify-center rounded-xl transition-all duration-300 ${
              inputMessage.trim() === "" || disabled
                ? "bg-slate-100 text-slate-400 cursor-not-allowed border border-transparent"
                : "bg-emerald-600 border border-emerald-700 text-white shadow-md hover:bg-emerald-700 hover:scale-[1.03] active:scale-95"
            }`}
            aria-label="Send message"
          >
            <Send size={16} strokeWidth={2.5} className={`${inputMessage.trim() === "" || disabled ? "" : "-translate-x-[1px] translate-y-[1px]"}`} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MessageInput;
