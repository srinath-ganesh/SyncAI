import React, { useState } from "react";
import dayjs from "dayjs";
import "./calendar-theme.css";

function getDaysInMonth(year: number, month: number) {
  const days = [];
  const firstDay = dayjs().year(year).month(month).date(1);
  const lastDay = firstDay.endOf("month");
  for (
    let d = firstDay;
    d.isBefore(lastDay) || d.isSame(lastDay, "day");
    d = d.add(1, "day")
  ) {
    days.push(d);
  }
  return days;
}

interface EventType {
  id: string;
  start: string | Date;
}

interface MiniCalendarProps {
  events: EventType[];
  onDaySelect: (day: dayjs.Dayjs) => void;
  selectedDay?: dayjs.Dayjs;
}

const MiniCalendar: React.FC<MiniCalendarProps> = ({
  events = [],
  onDaySelect,
  selectedDay,
}) => {
  const [currentMonth, setCurrentMonth] = useState(dayjs());
  const days = getDaysInMonth(currentMonth.year(), currentMonth.month());
  const startWeekday = days[0].day();

  // Map event dates for quick lookup
  const eventDates = new Set(
    events.map((ev) => dayjs(ev.start).format("YYYY-MM-DD"))
  );

  return (
    <div className="bg-white p-4 rounded-xl shadow-syncai w-full">
      <div className="flex justify-between items-center mb-2">
        <button
          className="syncai-btn px-2 py-1"
          onClick={() => setCurrentMonth(currentMonth.subtract(1, "month"))}
        >
          &#8592;
        </button>
        <div className="font-semibold text-lg">
          {currentMonth.format("MMMM YYYY")}
        </div>
        <button
          className="syncai-btn px-2 py-1"
          onClick={() => setCurrentMonth(currentMonth.add(1, "month"))}
        >
          &#8594;
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-gray-500 mb-1">
        {["S", "M", "T", "W", "T", "F", "S"].map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {Array(startWeekday)
          .fill(null)
          .map((_, i) => (
            <div key={"empty-" + i}></div>
          ))}
        {days.map((day) => {
          const dateStr = day.format("YYYY-MM-DD");
          const hasEvent = eventDates.has(dateStr);
          const isSelected = selectedDay && day.isSame(selectedDay, "day");
          return (
            <button
              key={dateStr}
              className={`mini-calendar-day${isSelected ? " selected" : ""}`}
              onClick={() => onDaySelect(day)}
            >
              {day.date()}
              {hasEvent && <span className="event-dot"></span>}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default MiniCalendar;
