"use client";

import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Search,
  Settings2,
} from "lucide-react";

export default function CalendarHeader({
  currentDate,
  view,
  onPrevious,
  onNext,
  onToday,
}) {
  return (
    <header className="flex items-center justify-between border-b border-zinc-800 px-6 py-5">
      <div className="flex items-center gap-4">
        <div className="rounded-xl bg-red-500/10 p-3 text-red-400">
          <CalendarDays size={22} />
        </div>

        <div>
          <h1 className="text-xl font-semibold tracking-wide">Calendar</h1>
          <p className="text-sm text-zinc-500">
            {(() => {
              switch (view) {
                case "day":
                  return currentDate.toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  });

                case "week": {
                  const start = new Date(currentDate);
                  start.setDate(start.getDate() - start.getDay());

                  const end = new Date(start);
                  end.setDate(start.getDate() + 6);

                  if (start.getMonth() === end.getMonth()) {
                    return `${start.toLocaleDateString("en-US", {
                      month: "long",
                    })} ${start.getDate()} – ${end.getDate()}, ${end.getFullYear()}`;
                  }

                  return `${start.toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })} – ${end.toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}`;
                }

                default:
                  return currentDate.toLocaleDateString("en-US", {
                    month: "long",
                    year: "numeric",
                  });
              }
            })()}
          </p>{" "}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onToday}
          className="rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm transition hover:bg-zinc-800"
        >
          Today
        </button>

        <button
          onClick={onPrevious}
          className="rounded-xl border border-zinc-800 p-2 transition hover:bg-zinc-800"
        >
          <ChevronLeft size={18} />
        </button>

        <button
          onClick={onNext}
          className="rounded-xl border border-zinc-800 p-2 transition hover:bg-zinc-800"
        >
          {" "}
          <ChevronRight size={18} />
        </button>

        <button className="rounded-xl border border-zinc-800 p-2 transition hover:bg-zinc-800">
          <Search size={18} />
        </button>

        <button className="rounded-xl border border-zinc-800 p-2 transition hover:bg-zinc-800">
          <Settings2 size={18} />
        </button>
      </div>
    </header>
  );
}
