"use client";

import {
  Inbox,
  Star,
  Clock3,
  Send,
  File,
  Trash2,
  CalendarDays,
} from "lucide-react";

const mailItems = [
  { icon: Inbox, name: "Inbox" },
  { icon: Star, name: "Starred" },
  { icon: Clock3, name: "Snoozed" },
  { icon: Send, name: "Sent" },
  { icon: File, name: "Drafts" },
  { icon: Trash2, name: "Trash" },
];

export default function Sidebar({ activeView, setActiveView }) {
  return (
    <aside className="w-72 border-r border-zinc-900 bg-black p-6">
      <h1 className="text-4xl font-bold">KUROI</h1>

      <p className="text-zinc-500">Samurai</p>

      <button className="mt-8 w-full rounded-2xl border border-red-600 py-4 font-medium transition hover:bg-red-600">
        Compose
      </button>

      {/* Main Navigation */}
      <div className="mt-8 space-y-2">
        <button
          onClick={() => setActiveView("gmail")}
          className={`flex w-full items-center gap-4 rounded-xl px-4 py-3 transition ${
            activeView === "gmail"
              ? "bg-red-600 text-white"
              : "hover:bg-zinc-900"
          }`}
        >
          <Inbox size={18} />
          Gmail
        </button>

        <button
          onClick={() => setActiveView("calendar")}
          className={`flex w-full items-center gap-4 rounded-xl px-4 py-3 transition ${
            activeView === "calendar"
              ? "bg-red-600 text-white"
              : "hover:bg-zinc-900"
          }`}
        >
          <CalendarDays size={18} />
          Calendar
        </button>
      </div>

      {/* Gmail Folders */}
      {activeView === "gmail" && (
        <div className="mt-10 space-y-2">
          {mailItems.map(({ icon: Icon, name }) => (
            <button
              key={name}
              className="flex w-full items-center gap-4 rounded-xl px-4 py-3 transition hover:bg-zinc-900"
            >
              <Icon size={18} />
              {name}
            </button>
          ))}
        </div>
      )}
    </aside>
  );
}
