"use client";

import MiniCalendar from "./MiniCalendar";
import UpcomingEvents from "./UpcomingEvents";

export default function CalendarSidebar({ events }) {
  return (
    <aside className="flex w-[330px] flex-col gap-6">
      <MiniCalendar events={events} />
      <UpcomingEvents events={events} />
    </aside>
  );
}
