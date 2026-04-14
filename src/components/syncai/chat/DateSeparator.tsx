// components/chat/DateSeparator.tsx
import React from "react";
import { formatMessageDate } from "@/utils/chatUtils";

interface DateSeparatorProps {
  date: Date;
}

const DateSeparator: React.FC<DateSeparatorProps> = ({ date }) => {
  return (
    <div className="flex justify-center my-4">
      <div className="bg-gray-100 text-gray-500 text-xs px-3 py-1 rounded-full">
        {formatMessageDate(date)}
      </div>
    </div>
  );
};

export default DateSeparator;
