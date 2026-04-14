import React from "react";
import dayjs from "dayjs";

// Inline eventTypeIcons for use in this component
const eventTypeIcons: Record<string, string> = {
  assignment_deadline: "📄",
  exam: "📝",
  class: "🏫",
  study_session: "📚",
  personal: "⭐",
};

interface EventType {
  id: string;
  title: string;
  start: string | Date;
  eventType: string;
}

interface EventsListProps {
  events: EventType[];
  selectedDay?: dayjs.Dayjs;
}

const EventsList: React.FC<EventsListProps> = ({
  events = [],
  selectedDay,
}) => {
  // Filter events for selected day, or show next 5 upcoming
  const filtered = selectedDay
    ? events.filter((ev) => dayjs(ev.start).isSame(selectedDay, "day"))
    : events
        .filter((ev) => dayjs(ev.start).isAfter(dayjs().subtract(1, "day")))
        .sort((a, b) => dayjs(a.start).diff(dayjs(b.start)))
        .slice(0, 5);

  if (filtered.length === 0) {
    return (
      <div className="bg-white p-4 rounded-xl shadow-syncai mt-3 text-gray-500 text-center">
        No events
      </div>
    );
  }

  return (
    <div className="bg-white p-4 rounded-xl shadow-syncai mt-3">
      <div className="font-semibold mb-2 text-base">
        {selectedDay
          ? `Events for ${dayjs(selectedDay).format("MMM D, YYYY")}`
          : "Upcoming Events"}
      </div>
      <ul className="space-y-2">
        {filtered.map((ev) => (
          <li key={ev.id} className="flex gap-2 items-center">
            <span className="event-icon">
              {eventTypeIcons[ev.eventType] || ""}
            </span>
            <span className="font-medium">{ev.title}</span>
            <span className="ml-auto text-xs text-gray-400">
              {dayjs(ev.start).format("h:mm A")}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default EventsList;
