import React, { useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import type { EventClickArg, EventContentArg, EventApi, EventInput } from "@fullcalendar/core";
import "./calendar-theme.css";

type EventType = "assignment_deadline" | "exam" | "class" | "study_session" | "personal";

const eventTypeIcons: Record<EventType, string> = {
  assignment_deadline: "📄",
  exam: "📝",
  class: "🏫",
  study_session: "📚",
  personal: "⭐",
};

const getColorForEventType = (type: string): string => {
  switch (type) {
    case "assignment_deadline":
      return "#4F8CFF";
    case "exam":
      return "#FF5A5F";
    case "class":
      return "#00B894";
    case "study_session":
      return "#FFD166";
    case "personal":
      return "#A259F7";
    default:
      return "#B2BEC3";
  }
};

const CalendarView = ({ events }: { events: EventInput[] }) => {
  const [selectedEvent, setSelectedEvent] = useState<EventApi | null>(null);

  const handleEventClick = (info: EventClickArg) => {
    setSelectedEvent(info.event);
  };

  const handleDateClick = () => {
    // Optionally open a modal for new event creation
  };

  const renderEventContent = (eventInfo: EventContentArg) => {
    const type = eventInfo.event.extendedProps.eventType as string;
    return (
      <div
        className="fc-syncai-event"
        style={{ background: getColorForEventType(type) }}
      >
        <span className="event-icon">{eventTypeIcons[type as EventType] || ""}</span>
        <span className="event-title">{eventInfo.event.title}</span>
      </div>
    );
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow-syncai">
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        headerToolbar={{
          left: "prev,next today",
          center: "title",
          right: "dayGridMonth,timeGridWeek,timeGridDay",
        }}
        events={events}
        eventContent={renderEventContent}
        eventClick={handleEventClick}
        dateClick={handleDateClick}
        height="auto"
      />

      {/* Event Details Modal */}
      {selectedEvent && (
        <div
          className="syncai-modal-overlay"
          onClick={() => setSelectedEvent(null)}
        >
          <div className="syncai-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-icon">
                {eventTypeIcons[selectedEvent.extendedProps.eventType as EventType]}
              </span>
              <h2>{selectedEvent.title}</h2>
            </div>
            <div className="modal-body">
              <p>
                <b>Description:</b>{" "}
                {selectedEvent.extendedProps.description || "-"}
              </p>
              <p>
                <b>Start:</b> {selectedEvent.start?.toLocaleString()}
              </p>
              <p>
                <b>End:</b> {selectedEvent.end?.toLocaleString() || "-"}
              </p>
              <p>
                <b>Type:</b> {selectedEvent.extendedProps.eventType}
              </p>
              {selectedEvent.extendedProps.completionStatus && (
                <p>
                  <b>Status:</b> {selectedEvent.extendedProps.completionStatus}
                </p>
              )}
              {selectedEvent.extendedProps.productivityRating && (
                <p>
                  <b>Productivity:</b>{" "}
                  {selectedEvent.extendedProps.productivityRating} / 5
                </p>
              )}
              {selectedEvent.extendedProps.engagementNotes && (
                <p>
                  <b>Notes:</b> {selectedEvent.extendedProps.engagementNotes}
                </p>
              )}
            </div>
            <div className="modal-footer">
              <button
                className="syncai-btn"
                onClick={() => setSelectedEvent(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CalendarView;
