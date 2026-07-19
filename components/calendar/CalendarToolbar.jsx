"use client";

import { Plus } from "lucide-react";

export default function CalendarToolbar({ view, setView }) {
  const views = ["month", "week", "day"];

  return (
    <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-950 px-6 py-3">
      <div className="flex rounded-xl border border-zinc-800 bg-zinc-900 p-1">
        {views.map((item) => (
          <button
            key={item}
            onClick={() => setView(item)}
            className={`rounded-lg px-4 py-2 text-sm font-medium capitalize transition-all ${
              view === item
                ? "bg-red-500 text-white shadow"
                : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <button className="flex items-center gap-2 rounded-xl bg-red-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-600">
        <Plus size={16} />
        New Event
      </button>
    </div>
  );
}
