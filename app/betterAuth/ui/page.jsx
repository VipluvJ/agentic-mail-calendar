import Sidebar from "../../../components/layout/sidebar";
import TopNavbar from "../../../components/layout/TopNavigation";
import Inbox from "../../../components/gmail/Inbox";
import AssistantPanel from "../../../components/ai/AssistantPanel";
import { headers } from "next/headers";
import { authInstance } from "../../../server/auth/authInstance";
import { getInbox } from "../../../server/gmail/getInbox";

export default async function UIPage() {
  const session = await authInstance.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return null;
  }

  return (
    <main className="flex h-screen overflow-hidden bg-[#090909] text-white">
      <Sidebar />

      <section className="flex flex-1 flex-col gap-6 p-6 overflow-hidden">
        <TopNavbar />

        {/* Workspace */}
        <div className="relative flex flex-1 overflow-hidden">
          {/* Inbox */}
          <div className="flex-1 overflow-hidden">
            <Inbox />
          </div>

          {/* AI Assistant */}
          <AssistantPanel />
        </div>
      </section>
    </main>
  );
}
