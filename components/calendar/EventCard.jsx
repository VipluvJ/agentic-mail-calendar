"use client";

import { useRef, useState } from "react";
import { Clock } from "lucide-react";

import Portal from "../../app/betterAuth/ui/Portal";
import EventTooltip from "./EventTooltip";

export default function EventCard({
  event,
  title,
  time,
  color = "bg-red-500",
}) {
  const [hovered, setHovered] = useState(false);

  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  const timeoutRef = useRef();

  function handleEnter(e) {
    const rect = e.currentTarget.getBoundingClientRect();

    const tooltipWidth = 320;

    let x = rect.right + 12;

    if (x + tooltipWidth > window.innerWidth) {
      x = rect.left - tooltipWidth - 12;
    }

    let y = rect.top;

    if (y + 450 > window.innerHeight) {
      y = window.innerHeight - 460;
    }

    setPosition({ x, y });
    setHovered(true);
  }

  function handleLeave() {
    timeoutRef.current = setTimeout(() => {
      setHovered(false);
    }, 150);
  }
  const allDay = !event?.start?.dateTime;

  return (
    <>
      <div
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        className="
          flex cursor-pointer items-center gap-2
          rounded-md border border-zinc-800
          bg-zinc-900
          px-2 py-1.5
          transition-all
          duration-150
          hover:border-zinc-700
          hover:bg-zinc-800
        "
      >
        <div className={`h-2.5 w-2.5 rounded-full ${color}`} />

        <div className="min-w-0 flex-1">
          <div className="truncate text-xs font-medium text-white">{title}</div>

          <div className="flex items-center gap-1 text-[10px] text-zinc-400">
            {!allDay && <Clock size={10} />}

            <span>{allDay ? "All Day" : time}</span>
          </div>
        </div>
      </div>

      {hovered && (
        <Portal>
          <EventTooltip event={event} x={position.x} y={position.y} />
        </Portal>
      )}
    </>
  );
}
