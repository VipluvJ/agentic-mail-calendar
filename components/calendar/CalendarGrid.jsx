"use client";

import MonthView from "./views/MonthView";
import WeekView from "./views/WeekView";
import DayView from "./views/DayView";

export default function CalendarGrid({ view, events, currentDate }) {
  return (
    <div className="h-full min-h-0 overflow-hidden">
      {view === "month" && (
        <MonthView events={events} currentDate={currentDate} />
      )}

      {view === "week" && (
        <WeekView events={events} currentDate={currentDate} />
      )}

      {view === "day" && <DayView events={events} currentDate={currentDate} />}
    </div>
  );
}
