"use client";

import DayCell from "./DayCell";

export default function WeekRow({ week, month, today, events }) {
  return (
    <div className="grid flex-1 grid-cols-7 border-b border-zinc-800 last:border-b-0">
      {week.map((date) => {
        const key =
          date.getFullYear() +
          "-" +
          String(date.getMonth() + 1).padStart(2, "0") +
          "-" +
          String(date.getDate()).padStart(2, "0");
        return (
          <DayCell
            key={key}
            date={date}
            currentMonth={month}
            today={today}
            events={events[key] || []}
          />
        );
      })}
    </div>
  );
}
