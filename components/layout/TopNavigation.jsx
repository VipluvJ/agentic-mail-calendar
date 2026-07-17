"use client";

import {
  Mail,
  Calendar,
  Search,
  Bell,
  Settings,
  CircleHelp,
} from "lucide-react";

export default function TopNavbar() {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-zinc-900 bg-[#111111] px-8 py-5">
      <div className="flex gap-10">
        <button className="flex items-center gap-2 border-b-2 border-red-500 pb-3 text-white">
          <Mail size={18} />
          Gmail
        </button>

        <button className="flex items-center gap-2 text-zinc-500 hover:text-white">
          <Calendar size={18} />
          Calendar
        </button>
      </div>

      <div className="flex items-center gap-5">
        <div className="flex items-center gap-3 rounded-xl bg-zinc-900 px-5 py-3">
          <Search size={18} />

          <input
            className="bg-transparent outline-none"
            placeholder="Search mail"
          />
        </div>

        <CircleHelp />

        <Settings />

        <Bell />
      </div>
    </div>
  );
}
