// utils/chatUtils.ts

// Format message time (hours and minutes)
export const formatTime = (date: Date): string => {
  if (!date || isNaN(date.getTime())) {
    return ""; // Return empty string for invalid dates
  }
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

// Format message date for separators
export const formatMessageDate = (date: Date): string => {
  // Ensure the date is valid before formatting
  if (!date || isNaN(date.getTime())) {
    console.warn("Invalid date:", date);
    return "Unknown date";
  }

  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  if (date.toDateString() === today.toDateString()) {
    return "Today";
  } else if (date.toDateString() === yesterday.toDateString()) {
    return "Yesterday";
  } else {
    return date.toLocaleDateString(undefined, {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
  }
};

// Group messages by date
export const groupMessagesByDate = (messages: any[]) => {
  const groups: Record<string, any[]> = {};

  messages.forEach((message) => {
    const date = message.timestamp.toDateString();
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(message);
  });

  return Object.entries(groups).map(([date, msgs]) => ({
    date: new Date(date),
    messages: msgs,
  }));
};

// Get messages that should be marked as read
export const getUnreadMessages = (
  messages: any[],
  viewedMessageIds: Set<string>
) => {
  return messages.filter(
    (msg) =>
      msg.sender === "ai" && !msg.read_status && !viewedMessageIds.has(msg.id)
  );
};

// Check if element is in viewport
export const isElementInViewport = (el: HTMLElement): boolean => {
  const rect = el.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <=
      (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
};
