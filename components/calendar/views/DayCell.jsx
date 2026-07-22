"use client";

import EventCard from "../EventCard";

export default function DayCell({ date, currentMonth, today, events = [] }) {
  const isToday =
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear();

  const isCurrentMonth = date.getMonth() === currentMonth;

  const visibleEvents = events.slice(0, 3);
  const hiddenCount = events.length - visibleEvents.length;

  return (
    <div
      className={`flex h-40 flex-col border-r border-zinc-800 p-2 transition-colors hover:bg-zinc-900 last:border-r-0 ${
        !isCurrentMonth ? "bg-zinc-950/50" : ""
      }`}
    >
      {/* Day Number */}
      <div className="mb-2 flex justify-end">
        <div
          className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium transition-colors ${
            isToday
              ? "bg-red-500 text-white"
              : isCurrentMonth
                ? "text-zinc-200"
                : "text-zinc-600"
          }`}
        >
          {date.getDate()}
        </div>
      </div>

      {/* Events */}
      <div className="flex-1 space-y-1 overflow-y-auto">
        {visibleEvents.map((event) => {
          const start = event.start?.dateTime || event.start?.date;

          const isAllDay = !!event.start?.date && !event.start?.dateTime;

          return (
            <EventCard
              key={event.id}
              event={event}
              title={event.summary || "Untitled Event"}
              time={
                isAllDay
                  ? "All Day"
                  : new Date(start).toLocaleTimeString([], {
                      hour: "numeric",
                      minute: "2-digit",
                    })
              }
              color="bg-red-500"
            />
          );
        })}

        {hiddenCount > 0 && (
          <button className="w-full rounded-md bg-zinc-800 py-1 text-xs text-zinc-400 transition hover:bg-zinc-700 hover:text-white">
            +{hiddenCount} more
          </button>
        )}
      </div>
    </div>
  );
}
