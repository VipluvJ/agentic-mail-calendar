"use client";

import {
  Mail,
  Calendar,
  Search,
  Bell,
  Settings,
  CircleHelp,
} from "lucide-react";

export default function TopNavbar({ activeView, setActiveView }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-zinc-900 bg-[#111111] px-8 py-5">
      <div className="flex gap-10">
        <button
          onClick={() => setActiveView("gmail")}
          className={`flex items-center gap-2 border-b-2 pb-3 transition ${
            activeView === "gmail"
              ? "border-red-500 text-white"
              : "border-transparent text-zinc-500 hover:text-white"
          }`}
        >
          <Mail size={18} />
          Gmail
        </button>

        <button
          onClick={() => setActiveView("calendar")}
          className={`flex items-center gap-2 border-b-2 pb-3 transition ${
            activeView === "calendar"
              ? "border-red-500 text-white"
              : "border-transparent text-zinc-500 hover:text-white"
          }`}
        >
          <Calendar size={18} />
          Calendar
        </button>
      </div>
    </div>
  );
}
