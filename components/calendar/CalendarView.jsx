"use client";

import { useEffect, useState } from "react";

import CalendarHeader from "./CalendarHeader";
import CalendarToolbar from "./CalendarToolbar";
import CalendarGrid from "./CalendarGrid";
import CalendarSidebar from "./CalendarSidebar";

export default function CalendarView() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const [view, setView] = useState("month");

  // Shared calendar date
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    async function loadEvents() {
      try {
        const res = await fetch("/api/connect/calendar/events");
        const data = await res.json();
        console.log("Calendar API", data.events);

        setEvents(data.events || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadEvents();
  }, []);

  function previous() {
    const date = new Date(currentDate);

    switch (view) {
      case "day":
        date.setDate(date.getDate() - 1);
        break;

      case "week":
        date.setDate(date.getDate() - 7);
        break;

      default:
        date.setMonth(date.getMonth() - 1);
    }

    setCurrentDate(date);
  }

  function next() {
    const date = new Date(currentDate);

    switch (view) {
      case "day":
        date.setDate(date.getDate() + 1);
        break;

      case "week":
        date.setDate(date.getDate() + 7);
        break;

      default:
        date.setMonth(date.getMonth() + 1);
    }

    setCurrentDate(date);
  }

  function goToToday() {
    setCurrentDate(new Date());
  }

  if (loading) {
    return (
      <main className="flex h-full items-center justify-center bg-black text-white">
        Loading calendar...
      </main>
    );
  }

  return (
    <main className="flex h-full min-h-0 flex-1 bg-black text-white">
      <div className="flex min-h-0 flex-1 gap-6 p-6">
        <section className="flex min-h-0 flex-1 flex-col rounded-2xl border border-zinc-800 bg-zinc-950">
          <CalendarHeader
            currentDate={currentDate}
            view={view}
            onPrevious={previous}
            onNext={next}
            onToday={goToToday}
          />

          <CalendarToolbar view={view} setView={setView} />

          <div className="min-h-0 flex-1">
            <CalendarGrid
              events={events}
              view={view}
              currentDate={currentDate}
            />
          </div>
        </section>

        <CalendarSidebar events={events} currentDate={currentDate} />
      </div>
    </main>
  );
}
