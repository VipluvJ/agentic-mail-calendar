"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  PanelRightOpen,
  PanelRightClose,
  Sparkles,
  History,
  Settings,
} from "lucide-react";

import ChatHeader from "../ai/ChatHeader";
import MessageList from "../ai/MessageList";
import ChatInput from "../ai/ChatInput";

export default function AssistantPanel() {
  const [open, setOpen] = useState(true);

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  async function sendMessage(message) {
    if (!message.trim() || loading) return;

    const userMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: message,
      createdAt: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [...messages, userMessage],
        }),
      });

      if (!res.ok) {
        throw new Error("Request failed");
      }

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: data.response ?? data.message,
          createdAt: Date.now(),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: "Something went wrong.",
          createdAt: Date.now(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className="absolute inset-y-0 right-0 flex z-40">
      {/* Rail */}

      <aside className="relative flex w-[72px] flex-col items-center rounded-3xl border border-zinc-800 bg-zinc-950/95 backdrop-blur-xl">
        <button
          onClick={() => setOpen((prev) => !prev)}
          className="mt-5 rounded-xl border border-zinc-700 p-3 transition hover:border-red-500 hover:bg-zinc-900"
        >
          {open ? <PanelRightClose size={18} /> : <PanelRightOpen size={18} />}
        </button>

        <div className="mt-8 flex flex-col gap-4">
          <button className="rounded-xl bg-red-500/10 p-3 text-red-500">
            <Sparkles size={18} />
          </button>

          <button className="rounded-xl p-3 text-zinc-500 transition hover:bg-zinc-900 hover:text-white">
            <History size={18} />
          </button>

          <button className="rounded-xl p-3 text-zinc-500 transition hover:bg-zinc-900 hover:text-white">
            <Settings size={18} />
          </button>
        </div>

        <div className="mb-5 mt-auto">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-orange-500 font-semibold text-white">
            V
          </div>
        </div>
      </aside>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="absolute inset-0 right-[72px] bg-black/20 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: 400 }}
              animate={{ x: 0 }}
              exit={{ x: 400 }}
              transition={{
                duration: 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute right-[72px] top-0 bottom-0 flex w-[420px] flex-col overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 shadow-2xl"
            >
              <ChatHeader />

              <div className="flex-1 overflow-hidden">
                <MessageList messages={messages} loading={loading} />
              </div>

              <ChatInput loading={loading} onSend={sendMessage} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
