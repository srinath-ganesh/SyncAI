// components/chat/UnreadIndicator.tsx
import React from "react";
import { MessageCircle } from "lucide-react";

interface UnreadIndicatorProps {
  count: number;
  onClick: () => void;
}

const UnreadIndicator: React.FC<UnreadIndicatorProps> = ({
  count,
  onClick,
}) => {
  if (count <= 0) return null;

  return (
    <div
      className="absolute bottom-20 right-4 z-10 bg-[#6366F1] text-white px-3 py-2 rounded-full shadow-md cursor-pointer flex items-center space-x-1"
      onClick={onClick}
    >
      <MessageCircle size={16} />
      <span>{count}</span>
    </div>
  );
};

export default UnreadIndicator;
