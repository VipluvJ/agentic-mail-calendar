"use client";

import { Clock } from "lucide-react";

export default function EventCard({ title, time, color = "bg-red-500" }) {
  return (
    <div
      className={`mb-1 rounded-md ${color} px-2 py-1 text-left text-[11px] text-white transition hover:scale-[1.02] hover:shadow-lg`}
    >
      <div className="truncate font-medium">{title}</div>

      <div className="mt-1 flex items-center gap-1 opacity-80">
        <Clock size={10} />
        <span>{time}</span>
      </div>
    </div>
  );
}
