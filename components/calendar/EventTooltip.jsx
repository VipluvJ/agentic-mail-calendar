"use client";

import {
  Clock,
  Calendar,
  MapPin,
  Users,
  FileText,
  Pencil,
  Trash2,
  ExternalLink,
} from "lucide-react";

export default function EventTooltip({ event, x, y }) {
  if (!event) return null;

  const start = event.start?.dateTime || event.start?.date;
  const end = event.end?.dateTime || event.end?.date;

  const time = event.start?.dateTime
    ? `${new Date(start).toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit",
      })} - ${new Date(end).toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit",
      })}`
    : "All Day";

  return (
    <div
      className="fixed z-[9999] w-80 rounded-2xl border border-zinc-700 bg-zinc-950 p-5 shadow-2xl"
      style={{
        left: x,
        top: y,
      }}
    >
      {" "}
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-white">
          {event.summary || "Untitled Event"}
        </h3>
      </div>
      <div className="space-y-3 text-sm text-zinc-300">
        <div className="flex items-center gap-3">
          <Clock size={16} className="text-red-400" />
          <span>{time}</span>
        </div>

        <div className="flex items-center gap-3">
          <Calendar size={16} className="text-red-400" />
          <span>
            {new Date(start).toLocaleDateString(undefined, {
              weekday: "long",
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </span>
        </div>

        {event.location && (
          <div className="flex items-center gap-3">
            <MapPin size={16} className="text-red-400" />
            <span>{event.location}</span>
          </div>
        )}

        {event.attendees?.length > 0 && (
          <div className="flex items-start gap-3">
            <Users size={16} className="mt-1 text-red-400" />

            <div className="space-y-1">
              {event.attendees.map((person, index) => (
                <div key={index}>{person.displayName || person.email}</div>
              ))}
            </div>
          </div>
        )}

        {event.description && (
          <div className="flex items-start gap-3">
            <FileText size={16} className="mt-1 text-red-400" />

            <p className="line-clamp-4 text-zinc-400">{event.description}</p>
          </div>
        )}
      </div>
      <div className="mt-5 flex items-center justify-between border-t border-zinc-800 pt-4">
        <button className="flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white">
          <Pencil size={16} />
          Edit
        </button>

        <button className="flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white">
          <ExternalLink size={16} />
          Open
        </button>

        <button className="flex items-center gap-2 text-sm text-red-400 transition hover:text-red-300">
          <Trash2 size={16} />
          Delete
        </button>
      </div>
    </div>
  );
}
