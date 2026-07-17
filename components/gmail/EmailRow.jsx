"use client";

import { Star, MoreVertical } from "lucide-react";

import GenerateReplyButton from "./GenerateReplyButton";

export default function EmailRow({ email }) {
  return (
    <div className="group flex items-center justify-between border-b border-zinc-900 px-6 py-5 transition hover:bg-zinc-900/50">
      <div className="flex items-center gap-5">
        <input type="checkbox" />

        <Star size={18} className="text-zinc-600 group-hover:text-white" />

        <div
          className={`h-2.5 w-2.5 rounded-full ${
            email.unread ? "bg-red-500" : "bg-transparent"
          }`}
        />

        <div className="w-48 font-medium">{email.sender}</div>

        <div>
          <h3 className="font-medium">{email.subject}</h3>

          <p className="mt-1 max-w-xl text-sm text-zinc-500">{email.preview}</p>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <span className="text-sm text-zinc-500">{email.time}</span>

        <GenerateReplyButton />

        <MoreVertical size={18} className="text-zinc-500" />
      </div>
    </div>
  );
}
