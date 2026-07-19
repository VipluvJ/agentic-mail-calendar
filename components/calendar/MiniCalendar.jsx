"use client";

const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const dates = [
  "",
  "",
  "",

  1,
  2,
  3,
  4,

  5,
  6,
  7,
  8,
  9,
  10,
  11,

  12,
  13,
  14,
  15,
  16,
  17,
  18,

  19,
  20,
  21,
  22,
  23,
  24,
  25,

  26,
  27,
  28,
  29,
  30,
  31,
];

export default function MiniCalendar() {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">July 2026</h2>

        <button className="text-sm text-zinc-500 hover:text-white">
          Today
        </button>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {weekDays.map((day, index) => (
          <div
            key={`${day}-${index}`}
            className="text-center text-xs font-medium text-zinc-500"
          >
            {day}
          </div>
        ))}

        {dates.map((date, index) => (
          <button
            key={index}
            className={`aspect-square rounded-lg text-sm transition

            ${
              date === 17
                ? "bg-red-500 text-white"
                : "text-zinc-300 hover:bg-zinc-800"
            }
            `}
          >
            {date}
          </button>
        ))}
      </div>
    </div>
  );
}
