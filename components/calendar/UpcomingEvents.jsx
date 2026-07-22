"use client";

import { Clock, MapPin, Users } from "lucide-react";

const events = [
  {
    title: "Daily Standup",
    time: "09:00 - 09:30",
    location: "Google Meet",
    attendees: 6,
    color: "bg-red-500",
  },

  {
    title: "Lunch with Team",
    time: "13:00 - 14:00",
    location: "Cafe",
    attendees: 4,
    color: "bg-orange-500",
  },

  {
    title: "Interview",
    time: "15:00 - 16:00",
    location: "Zoom",
    attendees: 2,
    color: "bg-emerald-500",
  },

  {
    title: "Project Review",
    time: "17:00 - 18:00",
    location: "Meeting Room",
    attendees: 8,
    color: "bg-blue-500",
  },
];

export default function UpcomingEvents() {
  return (
    <div className="flex flex-1 flex-col rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-white">Upcoming Events</h2>

        <p className="text-sm text-zinc-500"> Today&apos;s Schedule Schedule</p>
      </div>

      <div className="space-y-4 overflow-auto">
        {events.map((event) => (
          <div
            key={event.title}
            className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 transition hover:border-zinc-700 hover:bg-zinc-800"
          >
            <div className="mb-3 flex items-center gap-3">
              <div className={`h-3 w-3 rounded-full ${event.color}`} />

              <h3 className="font-medium text-white">{event.title}</h3>
            </div>

            <div className="space-y-2 text-sm text-zinc-400">
              <div className="flex items-center gap-2">
                <Clock size={14} />

                {event.time}
              </div>

              <div className="flex items-center gap-2">
                <MapPin size={14} />

                {event.location}
              </div>

              <div className="flex items-center gap-2">
                <Users size={14} />
                {event.attendees} attendees
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
