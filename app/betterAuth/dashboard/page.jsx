// app/page.tsx

import { Calendar, Link2, Lock, ChevronRight } from "lucide-react";
import { headers } from "next/headers";
import { authInstance } from "../../../server/auth/authInstance";
import { corsair } from "../../../lib/corsair";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function Home() {
  const session = await authInstance.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    console.log("DED");
  }

  // const tenant = corsair.withTenant(session.user.id);

  // const messages = await tenant.gmail.api.messages.list({
  //   maxResults: 5,
  // });

  // console.log(messages);

  // console.log(Object.keys(tenant.googlecalendar.api));
  // console.log(Object.keys(tenant.googlecalendar.api.calendar));
  // console.log(Object.keys(tenant.googlecalendar.api.events));
  // console.dir(tenant.googlecalendar.api.events.create, { depth: 2 });

  // try {
  //   const events = await tenant.googlecalendar.api.events.getMany({});

  //   console.log("✅ Calendar connected");
  //   console.log(events);
  // } catch (err) {
  //   console.error("❌ Calendar not connected");
  //   console.error(err);
  // }

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-slate-950 to-black flex items-center justify-center p-6">
      <div className="w-full max-w-xl rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl shadow-2xl p-10">
        {/* Icon */}
        <div className="flex justify-center">
          <div className="h-20 w-20 rounded-full bg-indigo-500/10 flex items-center justify-center">
            <Link2 className="h-10 w-10 text-indigo-400" />
          </div>
        </div>
        {/* Heading */}
        <div className="mt-8 text-center">
          <h1 className="text-4xl font-bold text-white">
            Connect your accounts
          </h1>

          <p className="mt-4 text-lg text-slate-400">
            Connect Google and Calendar to unlock seamless integration with our
            platform.
          </p>
        </div>
        {/* Google Button */}
        <button className="group mt-10 w-full rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] transition-all p-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img
              src="https://www.google.com/favicon.ico"
              alt="Google"
              className="h-8 w-8"
            />
            <Link href="/api/connect/gmail">Connect Gmail</Link>
          </div>

          <ChevronRight className="text-slate-500 group-hover:text-white transition" />
        </button>
        {/* Calendar Button */}
        {
          <button className="group mt-5 w-full rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] transition-all p-5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Calendar className="h-8 w-8 text-blue-400" />
              <span className="text-xl font-medium text-white">
                <Link href="/api/connect/calendar">Connect Calendar</Link>
              </span>
            </div>

            <ChevronRight className="text-slate-500 group-hover:text-white transition" />
          </button>
        }
        Footer
        <div className="mt-10 flex items-start gap-3 text-slate-500">
          <Lock className="h-5 w-5 mt-1" />
          <p>
            Your data is secure and private. We never share your information.
          </p>
        </div>
      </div>
    </main>
  );
}
