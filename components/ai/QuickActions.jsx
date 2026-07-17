import { Sparkles, CalendarPlus, Search, FileText } from "lucide-react";

const actions = [
  {
    title: "Summarize Email",
    icon: FileText,
  },
  {
    title: "Generate Reply",
    icon: Sparkles,
  },
  {
    title: "Create Event",
    icon: CalendarPlus,
  },
  {
    title: "Find Emails",
    icon: Search,
  },
];

export default function QuickActions() {
  return (
    <div>
      <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-zinc-500">
        Quick Actions
      </h3>

      <div className="grid gap-3">
        {actions.map(({ title, icon: Icon }) => (
          <button
            key={title}
            className="flex items-center gap-3 rounded-2xl border border-zinc-800 bg-zinc-950 p-4 transition-all duration-200 hover:-translate-y-1 hover:border-red-500 hover:bg-zinc-900"
          >
            <Icon size={18} className="text-red-500" />

            <span className="text-sm font-medium">{title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
