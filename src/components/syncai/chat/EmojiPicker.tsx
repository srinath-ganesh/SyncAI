// components/chat/EmojiPickerComponent.tsx
import React, { useState, useEffect } from "react";
import EmojiPicker from "emoji-picker-react";
import { Smile } from "lucide-react";

interface EmojiPickerComponentProps {
  onEmojiSelect: (emoji: string) => void;
}

const EmojiPickerComponent: React.FC<EmojiPickerComponentProps> = ({
  onEmojiSelect,
}) => {
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  // Close emoji picker when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        showEmojiPicker &&
        !(event.target as Element).closest(".emoji-picker-container")
      ) {
        setShowEmojiPicker(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showEmojiPicker]);

  // Handle emoji selection
  const handleEmojiClick = (emojiData: { emoji: string }) => {
    onEmojiSelect(emojiData.emoji);
    setShowEmojiPicker(false);
  };

  return (
    <div className="relative emoji-picker-container h-9 flex items-center justify-center">
      <button
        className="w-9 h-9 flex items-center justify-center text-slate-400 hover:text-emerald-600 transition-colors rounded-xl hover:bg-emerald-50"
        onClick={() => setShowEmojiPicker(!showEmojiPicker)}
        aria-label="Open emoji picker"
        type="button"
      >
        <Smile size={18} />
      </button>

      {showEmojiPicker && (
        <div className="absolute bottom-10 left-0 z-10">
          <EmojiPicker onEmojiClick={handleEmojiClick} />
        </div>
      )}
    </div>
  );
};

export default EmojiPickerComponent;
