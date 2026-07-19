"use client";

import { Bot, User } from "lucide-react";

export default function MessageBubble({ message }) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex items-end gap-3 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      {!isUser && (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 to-orange-500">
          <Bot size={18} className="text-white" />
        </div>
      )}

      <div
        className={`max-w-[82%] rounded-3xl px-5 py-4 shadow-lg ${
          isUser
            ? "rounded-br-md bg-gradient-to-br from-red-500 to-orange-500 text-white"
            : "rounded-bl-md border border-zinc-800 bg-zinc-900 text-zinc-100"
        }`}
      >
        <div className="whitespace-pre-wrap break-words text-[15px] leading-7">
          {message.content}
        </div>

        <div
          className={`mt-4 text-[11px] ${
            isUser ? "text-white/70" : "text-zinc-500"
          }`}
        >
          {new Date(message.createdAt).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </div>
      </div>

      {isUser && (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-zinc-800">
          <User size={18} />
        </div>
      )}
    </div>
  );
}
