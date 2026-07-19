"use client";

import { useState } from "react";

import Sidebar from "../../../components/layout/sidebar";
import TopNavbar from "../../../components/layout/TopNavigation";
import AssistantPanel from "../../../components/layout/AssistantPanel";

import Inbox from "../../../components/gmail/Inbox";
import CalendarView from "../../../components/calendar/CalendarView";

export default function UIPage() {
  const [activeView, setActiveView] = useState("gmail");

  return (
    <div className="flex h-screen overflow-hidden bg-black text-white">
      {/* Left Sidebar */}
      <Sidebar activeView={activeView} />

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <TopNavbar activeView={activeView} setActiveView={setActiveView} />

        <div className="flex-1 overflow-hidden">
          {activeView === "gmail" ? <Inbox /> : <CalendarView />}
        </div>
      </div>

      {/* AI Assistant */}
      <AssistantPanel />
    </div>
  );
}
