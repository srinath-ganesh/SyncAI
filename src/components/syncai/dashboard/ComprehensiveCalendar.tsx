import React, { useState, useEffect, useRef } from "react";
import dayjs from "dayjs";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  X,
  Clock,
  BookOpen,
  Brain,
  User,
  FileText,
  Award,
  Plus,
  ChevronDown,
} from "lucide-react";
import "./calendar-theme.css";

// Type definitions based on your database schema
interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  start_time: string | Date;
  end_time?: string | Date;
  all_day: boolean;
  event_type:
    | "assignment_deadline"
    | "exam"
    | "class"
    | "study_session"
    | "personal";
  course_id?: string;
  course_name?: string; // This would need to be joined from the courses table
  assignment_id?: string;
  external_event_id?: string;
  completion_status?: "scheduled" | "completed" | "skipped" | "in_progress";
  productivity_rating?: number;
  engagement_notes?: string;
}

interface CalendarViewProps {
  events: CalendarEvent[];
  onEventClick?: (event: CalendarEvent) => void;
  initialView?: "month" | "week" | "agenda";
  onAddEvent?: (date: dayjs.Dayjs) => void;
  minHeight?: string;
  maxHeight?: string;
}

const ComprehensiveCalendar: React.FC<CalendarViewProps> = ({
  events = [],
  onEventClick,
  initialView = "week", // Changed to week as default
  onAddEvent,
  minHeight = "600px",
  maxHeight = "800px",
}) => {
  const [currentDate, setCurrentDate] = useState(dayjs());
  const [selectedDay, setSelectedDay] = useState(dayjs());
  const [view, setView] = useState(initialView);
  const [eventDetails, setEventDetails] = useState<CalendarEvent | null>(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const calendarRef = useRef<HTMLDivElement>(null);
  const [showMoreEvents, setShowMoreEvents] = useState<{
    [key: string]: boolean;
  }>({});

  // Check if device is mobile
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Get days for the month view
  const getDaysInMonth = (date: dayjs.Dayjs) => {
    const days = [];
    const year = date.year();
    const month = date.month();
    const firstDay = dayjs().year(year).month(month).date(1);
    const lastDay = firstDay.endOf("month");

    // Include days from previous month to fill the first week
    const prevMonthDays = firstDay.day();
    for (let i = 0; i < prevMonthDays; i++) {
      days.push(firstDay.subtract(prevMonthDays - i, "day"));
    }

    // Current month days
    for (
      let d = firstDay;
      d.isBefore(lastDay) || d.isSame(lastDay, "day");
      d = d.add(1, "day")
    ) {
      days.push(d);
    }

    // Include days from next month to complete the last week
    const remainingDays = 7 - (days.length % 7);
    if (remainingDays < 7) {
      for (let i = 1; i <= remainingDays; i++) {
        days.push(lastDay.add(i, "day"));
      }
    }

    return days;
  };

  // Get days for the week view
  const getDaysInWeek = (date: dayjs.Dayjs) => {
    const days = [];
    const startOfWeek = date.startOf("week");

    for (let i = 0; i < 7; i++) {
      days.push(startOfWeek.add(i, "day"));
    }
    return days;
  };

  // Get hours for week view time grid
  const getHoursForWeek = () => {
    const hours = [];
    for (let i = 6; i < 23; i++) {
      // 6 AM to 10 PM
      hours.push(i);
    }
    return hours;
  };

  // Get events for a specific day
  const getEventsForDay = (day: dayjs.Dayjs) => {
    const dateStr = day.format("YYYY-MM-DD");
    return events
      .filter((event) => {
        const eventDate = dayjs(event.start_time).format("YYYY-MM-DD");
        return eventDate === dateStr;
      })
      .sort((a, b) => {
        // Sort by all-day events first, then by start time
        if (a.all_day && !b.all_day) return -1;
        if (!a.all_day && b.all_day) return 1;
        return dayjs(a.start_time).isBefore(dayjs(b.start_time)) ? -1 : 1;
      });
  };

  // Get all-day events for a specific day
  const getAllDayEventsForDay = (day: dayjs.Dayjs) => {
    return getEventsForDay(day).filter((event) => event.all_day);
  };

  // Get timed events for a specific day
  const getTimedEventsForDay = (day: dayjs.Dayjs) => {
    return getEventsForDay(day).filter((event) => !event.all_day);
  };

  // Get events for current week
  const getEventsForWeek = () => {
    const weekDays = getDaysInWeek(currentDate);
    const weekStart = weekDays[0].format("YYYY-MM-DD");
    const weekEnd = weekDays[6].format("YYYY-MM-DD");

    return events.filter((event) => {
      const eventDate = dayjs(event.start_time).format("YYYY-MM-DD");
      return eventDate >= weekStart && eventDate <= weekEnd;
    });
  };

  // Get events for a specific hour
  const getEventsForHour = (day: dayjs.Dayjs, hour: number) => {
    return getTimedEventsForDay(day).filter((event) => {
      const eventHour = dayjs(event.start_time).hour();
      return eventHour === hour;
    });
  };

  // Toggle show more events for a specific day
  const toggleShowMoreEvents = (dateStr: string) => {
    setShowMoreEvents((prev) => ({
      ...prev,
      [dateStr]: !prev[dateStr],
    }));
  };

  // Navigate to next/previous period
  const navigate = (direction: "prev" | "next") => {
    if (view === "month") {
      setCurrentDate(
        direction === "prev"
          ? currentDate.subtract(1, "month")
          : currentDate.add(1, "month")
      );
    } else if (view === "week") {
      setCurrentDate(
        direction === "prev"
          ? currentDate.subtract(1, "week")
          : currentDate.add(1, "week")
      );
    } else {
      setSelectedDay(
        direction === "prev"
          ? selectedDay.subtract(1, "day")
          : selectedDay.add(1, "day")
      );
    }
  };

  // Handle day selection
  const handleDaySelect = (day: dayjs.Dayjs) => {
    setSelectedDay(day);

    // If in month view, switch to agenda view when a day is selected
    if (view === "month") {
      setView("agenda");
    }
  };

  // Navigate to today
  const goToToday = () => {
    setCurrentDate(dayjs());
    setSelectedDay(dayjs());
  };

  // Get event type color and icon
  const getEventTypeInfo = (type: CalendarEvent["event_type"]) => {
    switch (type) {
      case "assignment_deadline":
        return {
          color: "bg-red-100 text-red-800 border-red-300",
          icon: <FileText size={16} className="text-red-600" />,
          barColor: "bg-red-500",
        };
      case "exam":
        return {
          color: "bg-orange-100 text-orange-800 border-orange-300",
          icon: <Award size={16} className="text-orange-600" />,
          barColor: "bg-orange-500",
        };
      case "class":
        return {
          color: "bg-indigo-100 text-indigo-800 border-indigo-300",
          icon: <BookOpen size={16} className="text-indigo-600" />,
          barColor: "bg-indigo-500",
        };
      case "study_session":
        return {
          color: "bg-purple-100 text-purple-800 border-purple-300",
          icon: <Brain size={16} className="text-purple-600" />,
          barColor: "bg-purple-500",
        };
      case "personal":
        return {
          color: "bg-green-100 text-green-800 border-green-300",
          icon: <User size={16} className="text-green-600" />,
          barColor: "bg-green-500",
        };
      default:
        return {
          color: "bg-gray-100 text-gray-800 border-gray-300",
          icon: <Calendar size={16} className="text-gray-600" />,
          barColor: "bg-gray-500",
        };
    }
  };

  // Get status indicator based on completion status
  const getCompletionStatusIndicator = (
    status?: CalendarEvent["completion_status"]
  ) => {
    if (!status) return null;

    const statusClasses = {
      scheduled: "bg-blue-100 text-blue-800",
      completed: "bg-green-100 text-green-800",
      skipped: "bg-amber-100 text-amber-800",
      in_progress: "bg-purple-100 text-purple-800",
    };

    return (
      <span
        className={`text-xs px-2 py-0.5 rounded-full ${statusClasses[status]}`}
      >
        {status.replace("_", " ")}
      </span>
    );
  };

  // Format time display
  const formatEventTime = (event: CalendarEvent) => {
    if (event.all_day) {
      return "All day";
    }

    let timeStr = dayjs(event.start_time).format("h:mm A");
    if (event.end_time) {
      timeStr += ` - ${dayjs(event.end_time).format("h:mm A")}`;
    }

    return timeStr;
  };

  // Check if a day has events
  const dayHasEvents = (day: dayjs.Dayjs) => {
    return getEventsForDay(day).length > 0;
  };

  // Check if a day is in current month
  const isCurrentMonth = (day: dayjs.Dayjs) => {
    return day.month() === currentDate.month();
  };

  // Get event indicators for month view
  const getMonthDayEventIndicators = (day: dayjs.Dayjs) => {
    const dayEvents = getEventsForDay(day);
    if (dayEvents.length === 0) return null;

    // Get unique event types
    const eventTypes = [...new Set(dayEvents.map((e) => e.event_type))];
    const totalEvents = dayEvents.length;

    return (
      <div className="flex flex-col items-center mt-1">
        {/* Display first event title if there's room */}
        {dayEvents.length > 0 && (
          <div className="text-xs truncate w-full text-center font-medium">
            {dayEvents[0].title.length > 10
              ? dayEvents[0].title.substring(0, 10) + "..."
              : dayEvents[0].title}
          </div>
        )}

        {/* Color bars for event types */}
        <div className="flex justify-center space-x-1 mt-1">
          {eventTypes.slice(0, 3).map((type, i) => {
            const { barColor } = getEventTypeInfo(type);
            return (
              <div key={i} className={`h-1 w-4 rounded-full ${barColor}`}></div>
            );
          })}
        </div>

        {/* Show count if more than one event */}
        {totalEvents > 1 && (
          <div className="text-xs text-gray-600 mt-1">{totalEvents} events</div>
        )}
      </div>
    );
  };

  // Check if a day is today
  const isToday = (day: dayjs.Dayjs) => {
    return day.format("YYYY-MM-DD") === dayjs().format("YYYY-MM-DD");
  };

  // Check if a day is selected
  const isSelected = (day: dayjs.Dayjs) => {
    return day.format("YYYY-MM-DD") === selectedDay.format("YYYY-MM-DD");
  };

  // Check if current time is within an hour block
  const isCurrentTimeInHour = (hour: number) => {
    const now = dayjs();
    return now.hour() === hour;
  };

  // Get current time position for week view timeline
  const getCurrentTimePosition = () => {
    const now = dayjs();
    const hour = now.hour();
    const minute = now.minute();
    // Calculate position as percentage through the hour
    return (minute / 60) * 100;
  };

  // View toggles
  const renderViewToggles = () => (
    <div className="flex space-x-2 text-sm">
      <button
        onClick={() => setView("month")}
        className={`px-3 py-1 rounded-md ${
          view === "month"
            ? "bg-indigo-100 text-indigo-800 font-medium"
            : "hover:bg-gray-100"
        }`}
      >
        Month
      </button>
      <button
        onClick={() => setView("week")}
        className={`px-3 py-1 rounded-md ${
          view === "week"
            ? "bg-indigo-100 text-indigo-800 font-medium"
            : "hover:bg-gray-100"
        }`}
      >
        Week
      </button>
      <button
        onClick={() => setView("agenda")}
        className={`px-3 py-1 rounded-md ${
          view === "agenda"
            ? "bg-indigo-100 text-indigo-800 font-medium"
            : "hover:bg-gray-100"
        }`}
      >
        Agenda
      </button>
    </div>
  );

  // Month view
  const renderMonthView = () => {
    const days = getDaysInMonth(currentDate);

    return (
      <div className="mt-2">
        <div className="grid grid-cols-7 gap-1 text-center text-sm font-medium text-gray-500 mb-1">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d} className="py-1">
              {d}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {days.map((day) => {
            const hasEvents = dayHasEvents(day);
            const today = isToday(day);
            const selected = isSelected(day);
            const inCurrentMonth = isCurrentMonth(day);

            return (
              <button
                key={day.format("YYYY-MM-DD")}
                className={`relative rounded-md border flex flex-col items-center justify-start p-1
                  ${
                    today
                      ? "border-indigo-500 bg-indigo-50"
                      : "border-gray-200 hover:bg-gray-50"
                  }
                  ${selected ? "ring-2 ring-indigo-500" : ""}
                  ${!inCurrentMonth ? "opacity-40" : ""}
                  h-24 overflow-hidden
                `}
                onClick={() => handleDaySelect(day)}
              >
                <span
                  className={`text-sm ${
                    today ? "font-bold text-indigo-600" : ""
                  }`}
                >
                  {day.date()}
                </span>
                {hasEvents && getMonthDayEventIndicators(day)}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  // Week view for desktop
  const renderWeekViewDesktop = () => {
    const days = getDaysInWeek(currentDate);
    const hours = getHoursForWeek();
    const now = dayjs();

    return (
      <div className="mt-2 flex flex-col">
        {/* All-day events section */}
        <div className="border-b border-gray-200 pb-2 mb-2">
          <div className="grid grid-cols-8 gap-1">
            <div className="text-xs font-medium text-gray-500 py-1 pl-2">
              All-day
            </div>
            {days.map((day) => {
              const allDayEvents = getAllDayEventsForDay(day);
              const today = isToday(day);
              return (
                <div
                  key={day.format("YYYY-MM-DD")}
                  className={`p-1 ${today ? "bg-indigo-50 rounded-md" : ""}`}
                >
                  {allDayEvents.length > 0 ? (
                    <div className="space-y-1 max-h-20 overflow-y-auto">
                      {allDayEvents.map((event, idx) => {
                        const { barColor } = getEventTypeInfo(event.event_type);
                        return (
                          <button
                            key={`allday-${event.id}-${idx}`}
                            className="w-full text-left px-1 py-0.5 rounded-sm text-xs font-medium truncate border-l-4 bg-white shadow-sm"
                            style={{
                              borderLeftColor: barColor.replace("bg-", ""),
                            }}
                            onClick={() =>
                              onEventClick
                                ? onEventClick(event)
                                : setEventDetails(event)
                            }
                          >
                            {event.title}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="h-6"></div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Time grid */}
        <div className="grid grid-cols-8 gap-1">
          {/* Time labels column */}
          <div className="space-y-12">
            {hours.map((hour) => (
              <div key={`hour-${hour}`} className="relative h-12">
                <span className="absolute -top-2 text-xs text-gray-500">
                  {hour === 0
                    ? "12 AM"
                    : hour < 12
                    ? `${hour} AM`
                    : hour === 12
                    ? "12 PM"
                    : `${hour - 12} PM`}
                </span>
              </div>
            ))}
          </div>

          {/* Days columns with time slots */}
          {days.map((day) => {
            const today = isToday(day);

            return (
              <div
                key={day.format("YYYY-MM-DD")}
                className={`relative ${today ? "bg-indigo-50" : ""}`}
              >
                {/* Day header */}
                <div
                  className={`text-center py-1 text-xs font-medium sticky top-0 bg-white z-10
                    ${today ? "text-indigo-600" : "text-gray-700"}`}
                >
                  {day.format("ddd D")}
                </div>

                {/* Time slots */}
                <div className="relative">
                  {hours.map((hour) => {
                    const hourEvents = getEventsForHour(day, hour);
                    const isCurrentHour = today && isCurrentTimeInHour(hour);

                    return (
                      <div
                        key={`${day.format("YYYY-MM-DD")}-${hour}`}
                        className={`h-12 border-t border-gray-100 relative
                          ${isCurrentHour ? "bg-indigo-50" : ""}`}
                      >
                        {hourEvents.map((event, idx) => {
                          const { color, icon } = getEventTypeInfo(
                            event.event_type
                          );
                          return (
                            <button
                              key={`${event.id}-${idx}`}
                              className={`absolute left-0 right-0 mx-0.5 p-1 rounded text-left ${color} text-xs overflow-hidden z-20`}
                              style={{
                                top: `${
                                  (dayjs(event.start_time).minute() / 60) * 100
                                }%`,
                                height: event.end_time
                                  ? `${
                                      (dayjs(event.end_time).diff(
                                        dayjs(event.start_time),
                                        "minute"
                                      ) /
                                        60) *
                                      100
                                    }%`
                                  : "30%",
                                minHeight: "20px",
                                maxHeight: "100%",
                              }}
                              onClick={() =>
                                onEventClick
                                  ? onEventClick(event)
                                  : setEventDetails(event)
                              }
                            >
                              <div className="flex items-start">
                                <div className="flex-shrink-0 mr-1">{icon}</div>
                                <div className="truncate font-medium">
                                  {event.title}
                                </div>
                              </div>
                            </button>
                          );
                        })}

                        {/* Current time indicator */}
                        {isCurrentHour && (
                          <div
                            className="absolute left-0 right-0 border-t-2 border-red-500 z-10"
                            style={{ top: `${getCurrentTimePosition()}%` }}
                          >
                            <div className="w-2 h-2 rounded-full bg-red-500 -mt-1"></div>
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {/* Quick add button */}
                  {onAddEvent && (
                    <button
                      className="absolute bottom-2 right-2 w-6 h-6 bg-indigo-500 text-white rounded-full flex items-center justify-center shadow-md hover:bg-indigo-600 z-30"
                      onClick={() => onAddEvent(day)}
                    >
                      <Plus size={14} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // Week view for mobile
  const renderWeekViewMobile = () => {
    const days = getDaysInWeek(currentDate);

    return (
      <div className="mt-2 space-y-4">
        {days.map((day) => {
          const dayEvents = getEventsForDay(day);
          const allDayEvents = getAllDayEventsForDay(day);
          const timedEvents = getTimedEventsForDay(day);
          const today = isToday(day);
          const dateStr = day.format("YYYY-MM-DD");
          const showAll = showMoreEvents[dateStr] || false;

          // Limit visible events unless "show more" is clicked
          const visibleTimedEvents = showAll
            ? timedEvents
            : timedEvents.slice(0, 2);
          const hasMoreEvents = timedEvents.length > 2 && !showAll;

          return (
            <div
              key={day.format("YYYY-MM-DD")}
              className={`border rounded-lg overflow-hidden 
                ${today ? "border-indigo-500" : "border-gray-200"}`}
            >
              {/* Day header */}
              <div className={`p-2 ${today ? "bg-indigo-100" : "bg-gray-50"}`}>
                <div className="font-medium">
                  {day.format("dddd")}
                  <span className="ml-1 text-gray-500">
                    {day.format("MMM D")}
                  </span>
                  {today && (
                    <span className="ml-1 text-xs bg-indigo-500 text-white px-2 py-0.5 rounded-full">
                      Today
                    </span>
                  )}
                </div>
              </div>

              {/* All-day events */}
              {allDayEvents.length > 0 && (
                <div className="px-2 pt-1 pb-2 border-b border-gray-100">
                  <div className="text-xs text-gray-500 mb-1">All-day</div>
                  <div className="space-y-1">
                    {allDayEvents.map((event, idx) => {
                      const { color, icon } = getEventTypeInfo(
                        event.event_type
                      );
                      return (
                        <button
                          key={`mobile-allday-${event.id}-${idx}`}
                          className={`w-full p-1.5 rounded text-left flex items-start space-x-1 ${color}`}
                          onClick={() =>
                            onEventClick
                              ? onEventClick(event)
                              : setEventDetails(event)
                          }
                        >
                          <div className="flex-shrink-0">{icon}</div>
                          <div className="font-medium text-sm">
                            {event.title}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Timed events */}
              <div className="p-2 space-y-2">
                {visibleTimedEvents.length > 0 ? (
                  <>
                    {visibleTimedEvents.map((event, idx) => {
                      const { color, icon } = getEventTypeInfo(
                        event.event_type
                      );
                      return (
                        <button
                          key={`mobile-timed-${event.id}-${idx}`}
                          className={`w-full p-2 rounded text-left ${color} flex items-start space-x-2`}
                          onClick={() =>
                            onEventClick
                              ? onEventClick(event)
                              : setEventDetails(event)
                          }
                        >
                          <div className="flex-shrink-0 mt-0.5">{icon}</div>
                          <div className="flex-1">
                            <div className="font-medium">{event.title}</div>
                            <div className="text-xs flex items-center mt-1">
                              <Clock size={12} className="mr-1" />
                              {formatEventTime(event)}
                            </div>
                            {event.course_name && (
                              <div className="text-xs mt-1 opacity-75">
                                {event.course_name}
                              </div>
                            )}
                          </div>
                          {event.completion_status && (
                            <div className="text-right">
                              {getCompletionStatusIndicator(
                                event.completion_status
                              )}
                            </div>
                          )}
                        </button>
                      );
                    })}

                    {/* Show more/less button */}
                    {(hasMoreEvents || showAll) && (
                      <button
                        className="w-full text-center py-1 text-sm text-indigo-600 hover:text-indigo-800"
                        onClick={() => toggleShowMoreEvents(dateStr)}
                      >
                        {hasMoreEvents
                          ? `Show ${timedEvents.length - 2} more events`
                          : "Show less"}
                        <ChevronDown
                          size={16}
                          className={`inline ml-1 transition-transform ${
                            showAll ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    )}
                  </>
                ) : (
                  <div className="text-center py-4 text-gray-400 text-sm">
                    No events scheduled
                  </div>
                )}

                {/* Quick add button */}
                {onAddEvent && (
                  <button
                    className="w-full mt-2 py-1.5 bg-indigo-100 text-indigo-600 rounded-md text-sm font-medium flex items-center justify-center"
                    onClick={() => onAddEvent(day)}
                  >
                    <Plus size={16} className="mr-1" />
                    Add event
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  // Agenda view
  const renderAgendaView = () => {
    const todaysEvents = getEventsForDay(selectedDay);

    return (
      <div className="mt-2 space-y-4">
        <div className="flex items-center justify-between">
          <button
            className="text-indigo-600 hover:text-indigo-800"
            onClick={() => navigate("prev")}
          >
            <ChevronLeft size={20} />
          </button>
          <h3 className="text-lg font-semibold">
            {selectedDay.format("dddd, MMMM D, YYYY")}
            {isToday(selectedDay) && (
              <span className="ml-2 text-sm bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-full">
                Today
              </span>
            )}
          </h3>
          <button
            className="text-indigo-600 hover:text-indigo-800"
            onClick={() => navigate("next")}
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {todaysEvents.length > 0 ? (
          <div className="space-y-2">
            {todaysEvents.map((event, idx) => {
              const { color, icon } = getEventTypeInfo(event.event_type);

              return (
                <button
                  key={`agenda-${event.id}-${idx}`}
                  className={`w-full p-3 rounded-lg border ${color} text-left`}
                  onClick={() =>
                    onEventClick ? onEventClick(event) : setEventDetails(event)
                  }
                >
                  <div className="flex justify-between items-start">
                    <div className="flex">
                      <div className="flex-shrink-0 mt-1 mr-2">{icon}</div>
                      <div>
                        <div className="font-medium">{event.title}</div>
                        {event.course_name && (
                          <div className="text-sm opacity-75">
                            {event.course_name}
                          </div>
                        )}
                        <div className="text-sm mt-1 flex items-center">
                          <Clock size={14} className="mr-1" />
                          {formatEventTime(event)}
                        </div>
                        {event.description && (
                          <div className="text-sm mt-1">
                            {event.description}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col items-end space-y-1">
                      {event.completion_status &&
                        getCompletionStatusIndicator(event.completion_status)}
                      {event.productivity_rating && (
                        <div className="flex items-center space-x-0.5">
                          {Array(5)
                            .fill(0)
                            .map((_, i) => (
                              <span
                                key={i}
                                className={`w-2 h-2 rounded-full ${
                                  i < event.productivity_rating!
                                    ? "bg-green-500"
                                    : "bg-gray-300"
                                }`}
                              ></span>
                            ))}
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-8 bg-gray-50 rounded-lg border border-gray-200">
            <Calendar size={24} className="mx-auto text-gray-400 mb-2" />
            <p className="text-gray-500">No events scheduled for this day</p>
            <button
              className="mt-2 text-sm text-indigo-600 hover:text-indigo-800"
              onClick={() => setView("month")}
            >
              Back to Month View
            </button>
          </div>
        )}
      </div>
    );
  };

  // Event details modal
  const renderEventDetailsModal = () => {
    if (!eventDetails) return null;

    const { color, icon } = getEventTypeInfo(eventDetails.event_type);

    return (
      <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
          <div className="flex justify-between items-center p-4 border-b">
            <div className="flex items-center">
              {icon}
              <h3 className="font-semibold ml-2">Event Details</h3>
            </div>
            <button
              onClick={() => setEventDetails(null)}
              className="text-gray-500 hover:text-gray-700"
            >
              <X size={20} />
            </button>
          </div>
          <div className="p-4">
            <div className={`p-4 rounded-lg ${color}`}>
              <h4 className="font-medium text-lg mb-2">{eventDetails.title}</h4>

              {eventDetails.course_name && (
                <div className="flex items-center mb-2">
                  <span className="font-medium mr-2">Course:</span>
                  <span>{eventDetails.course_name}</span>
                </div>
              )}

              <div className="flex items-center mb-2">
                <span className="font-medium mr-2">Time:</span>
                <span>
                  {dayjs(eventDetails.start_time).format("dddd, MMMM D, YYYY")}
                  <br />
                  {formatEventTime(eventDetails)}
                </span>
              </div>

              <div className="flex items-center mb-2">
                <span className="font-medium mr-2">Type:</span>
                <span className="capitalize">
                  {eventDetails.event_type.replace("_", " ")}
                </span>
              </div>

              {eventDetails.completion_status && (
                <div className="flex items-center mb-2">
                  <span className="font-medium mr-2">Status:</span>
                  <span className="capitalize">
                    {eventDetails.completion_status.replace("_", " ")}
                  </span>
                </div>
              )}

              {eventDetails.productivity_rating && (
                <div className="mb-2">
                  <span className="font-medium mr-2">Productivity:</span>
                  <div className="flex items-center space-x-1 mt-1">
                    {Array(5)
                      .fill(0)
                      .map((_, i) => (
                        <span
                          key={i}
                          className={`w-4 h-4 rounded-full ${
                            i < eventDetails.productivity_rating!
                              ? "bg-green-500"
                              : "bg-gray-300"
                          }`}
                        ></span>
                      ))}
                  </div>
                </div>
              )}

              {eventDetails.description && (
                <div>
                  <div className="font-medium mb-1">Description:</div>
                  <p className="text-sm">{eventDetails.description}</p>
                </div>
              )}

              {eventDetails.engagement_notes && (
                <div className="mt-3">
                  <div className="font-medium mb-1">Session Notes:</div>
                  <p className="text-sm italic">
                    {eventDetails.engagement_notes}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-4 flex justify-end space-x-2">
              <button
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-md"
                onClick={() => setEventDetails(null)}
              >
                Close
              </button>
              {eventDetails.event_type === "study_session" &&
                eventDetails.completion_status !== "completed" &&
                eventDetails.completion_status !== "skipped" && (
                  <button className="px-4 py-2 bg-indigo-600 text-white hover:bg-indigo-700 rounded-md">
                    {eventDetails.completion_status === "in_progress"
                      ? "Complete Session"
                      : "Start Session"}
                  </button>
                )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div
      ref={calendarRef}
      className="bg-white p-4 rounded-xl shadow-md w-full overflow-hidden"
      style={{ minHeight, maxHeight }}
    >
      <div className="flex flex-col md:flex-row md:justify-between md:items-center space-y-2 md:space-y-0 mb-4">
        <div className="flex items-center space-x-2">
          <button
            className="p-1 rounded-full hover:bg-gray-100"
            onClick={() => navigate("prev")}
          >
            <ChevronLeft size={20} />
          </button>
          <h2 className="font-semibold text-lg">
            {view === "month"
              ? currentDate.format("MMMM YYYY")
              : view === "week"
              ? `${getDaysInWeek(currentDate)[0].format(
                  "MMM D"
                )} - ${getDaysInWeek(currentDate)[6].format("MMM D, YYYY")}`
              : selectedDay.format("MMMM YYYY")}
          </h2>
          <button
            className="p-1 rounded-full hover:bg-gray-100"
            onClick={() => navigate("next")}
          >
            <ChevronRight size={20} />
          </button>
          <button
            className="ml-2 px-2 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-md"
            onClick={goToToday}
          >
            Today
          </button>
        </div>
        {renderViewToggles()}
      </div>

      <div
        className="overflow-y-auto"
        style={{ maxHeight: "calc(100% - 60px)" }}
      >
        {view === "month" && renderMonthView()}
        {view === "week" &&
          (isMobile ? renderWeekViewMobile() : renderWeekViewDesktop())}
        {view === "agenda" && renderAgendaView()}
      </div>

      {renderEventDetailsModal()}
    </div>
  );
};

export default ComprehensiveCalendar;
