"use client";

import { useMemo } from "react";
import WeekRow from "./WeekRow";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function MonthView({ events = [], currentDate }) {
  const today = new Date();

  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();

  const groupedEvents = useMemo(() => {
    const grouped = Object.create(null);
    events.forEach((event) => {
      const start = event.start?.dateTime || event.start?.date;

      if (!start) return;

      const date = new Date(start);

      const key =
        date.getFullYear() +
        "-" +
        String(date.getMonth() + 1).padStart(2, "0") +
        "-" +
        String(date.getDate()).padStart(2, "0");
      if (!grouped[key]) {
        grouped[key] = [];
      }

      grouped[key].push(event);
    });

    return grouped;
  }, [events]);

  const weeks = useMemo(() => {
    const firstDay = new Date(currentYear, currentMonth, 1);

    const start = new Date(firstDay);

    start.setDate(firstDay.getDate() - firstDay.getDay());

    const result = [];

    let cursor = new Date(start);

    for (let week = 0; week < 6; week++) {
      const days = [];

      for (let day = 0; day < 7; day++) {
        days.push(new Date(cursor));
        cursor.setDate(cursor.getDate() + 1);
      }

      result.push(days);
    }

    return result;
  }, [currentYear, currentMonth]);

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
      {/* Weekday Header */}
      <div className="grid grid-cols-7 border-b border-zinc-800 bg-zinc-900">
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            className="py-3 text-center text-xs font-semibold uppercase tracking-wider text-zinc-500"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Month */}
      <div className="flex-1 overflow-y-auto no-scrollbar">
        <div className="flex min-h-full flex-col">
          {weeks.map((week, index) => (
            <WeekRow
              key={index}
              week={week}
              month={currentMonth}
              today={today}
              events={groupedEvents}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
