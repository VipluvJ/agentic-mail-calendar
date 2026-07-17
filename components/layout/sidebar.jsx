"use client";

import { Inbox, Star, Clock3, Send, File, Trash2 } from "lucide-react";

const items = [
  { icon: Inbox, name: "Inbox" },
  { icon: Star, name: "Starred" },
  { icon: Clock3, name: "Snoozed" },
  { icon: Send, name: "Sent" },
  { icon: File, name: "Drafts" },
  { icon: Trash2, name: "Trash" },
];

export default function Sidebar() {
  return (
    <aside className="w-72 border-r border-zinc-900 bg-black p-6">
      <h1 className="text-4xl font-bold">KUROI</h1>

      <p className="text-zinc-500">Samurai</p>

      <button className="mt-8 w-full rounded-2xl border border-red-600 py-4 font-medium hover:bg-red-600">
        Compose
      </button>

      <div className="mt-8 space-y-2">
        {items.map(({ icon: Icon, name }) => (
          <button
            key={name}
            className="flex w-full items-center gap-4 rounded-xl px-4 py-3 transition hover:bg-zinc-900"
          >
            <Icon size={18} />

            {name}
          </button>
        ))}
      </div>
    </aside>
  );
}
