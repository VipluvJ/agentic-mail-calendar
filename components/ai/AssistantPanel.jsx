"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  PanelRightClose,
  PanelRightOpen,
  History,
  Settings,
} from "lucide-react";

import QuickActions from "./QuickActions";
import ChatMessages from "./ChatMessages";
import PromptBox from "./PromptBox";

export default function AssistantPanel() {
  const [open, setOpen] = useState(false);

  return (
    <div className="absolute inset-y-0 right-0 z-40 flex">
      {/* AI Rail */}

      <aside className="relative flex h-full w-[68px] flex-col items-center rounded-3xl border border-zinc-800 bg-zinc-950/95 backdrop-blur-xl shadow-xl">
        <button
          onClick={() => setOpen(true)}
          className="mt-5 rounded-xl border border-zinc-700 p-3 transition-all duration-200 hover:border-red-500 hover:bg-zinc-900"
        >
          <PanelRightOpen size={18} />
        </button>

        <div className="mt-8 flex flex-col gap-4">
          <button className="rounded-xl p-3 text-red-500 transition hover:bg-zinc-900">
            <Sparkles size={18} />
          </button>

          <button className="rounded-xl p-3 text-zinc-400 transition hover:bg-zinc-900 hover:text-white">
            <History size={18} />
          </button>

          <button className="rounded-xl p-3 text-zinc-400 transition hover:bg-zinc-900 hover:text-white">
            <Settings size={18} />
          </button>
        </div>

        <div className="mt-auto mb-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-500 font-semibold">
            V
          </div>
        </div>
      </aside>

      <AnimatePresence>
        {open && (
          <>
            {/* Overlay */}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              className="absolute inset-0 right-[68px] bg-black/20 backdrop-blur-[2px]"
            />

            {/* Sliding Panel */}

            <motion.aside
              initial={{ x: 360 }}
              animate={{ x: 0 }}
              exit={{ x: 360 }}
              transition={{
                duration: 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute right-[68px] top-0 bottom-0 flex w-[340px] flex-col overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950/95 backdrop-blur-xl shadow-[0_25px_60px_rgba(0,0,0,.45)]"
            >
              {/* Header */}

              <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-4">
                <div>
                  <div className="flex items-center gap-2">
                    <Sparkles size={18} className="text-red-500" />

                    <h2 className="text-lg font-semibold">Kuroi AI</h2>
                  </div>

                  <p className="mt-1 text-xs text-zinc-500">
                    Gmail + Calendar Assistant
                  </p>
                </div>

                <button
                  onClick={() => setOpen(false)}
                  className="rounded-xl border border-zinc-700 p-2 transition hover:border-red-500 hover:bg-zinc-900"
                >
                  <PanelRightClose size={18} />
                </button>
              </div>

              {/* Body */}

              <div className="flex-1 overflow-y-auto no-scrollbar p-5">
                <QuickActions />

                <div className="mt-6">
                  <ChatMessages />
                </div>
              </div>

              {/* Prompt */}

              <div className="border-t border-zinc-800 bg-zinc-950 p-4">
                <PromptBox />
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
