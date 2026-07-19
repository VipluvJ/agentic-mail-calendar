"use client";

const hours = Array.from({ length: 24 }, (_, i) => i);

export default function DayView({ events }) {
  return (
    <div className="h-full overflow-auto no-scrollbar">
      {" "}
      {hours.map((hour) => (
        <div key={hour} className="flex h-20 border-b border-zinc-800">
          <div className="w-24 border-r border-zinc-800 p-3 text-sm text-zinc-500">
            {hour.toString().padStart(2, "0")}:00
          </div>

          <div className="flex-1 hover:bg-zinc-900" />
        </div>
      ))}
    </div>
  );
}
