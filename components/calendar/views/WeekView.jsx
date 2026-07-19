"use client";

const hours = Array.from({ length: 24 }, (_, i) => i);

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function WeekView({ events }) {
  return (
    <div className="flex h-full min-h-0 overflow-auto no-scrollbar rounded-xl">
      {" "}
      <div className="grid min-w-full grid-cols-8">
        <div className="border-r border-zinc-800 bg-zinc-950">
          {hours.map((hour) => (
            <div
              key={hour}
              className="flex h-20 items-start justify-end border-b border-zinc-800 pr-3 pt-2 text-xs text-zinc-500"
            >
              {hour.toString().padStart(2, "0")}:00
            </div>
          ))}
        </div>

        {days.map((day) => (
          <div key={day} className="border-r border-zinc-800">
            <div className="sticky top-0 border-b border-zinc-800 bg-zinc-900 py-3 text-center font-medium">
              {day}
            </div>

            {hours.map((hour) => (
              <div
                key={hour}
                className="h-20 border-b border-zinc-800 hover:bg-zinc-900"
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
