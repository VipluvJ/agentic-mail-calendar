import { prisma } from "../../lib/db";
import { startCalendarWatch } from "../calendar/startWatch";

export async function ensureCalendarWatch(tenantId) {
  const state = await prisma.googleIntegrationState.findUnique({
    where: {
      tenantId,
    },
  });

  const now = new Date();

  // Watch still active
  if (state?.calendarExpiration && state.calendarExpiration > now) {
    console.log("✅ Calendar watch already active");
    return;
  }

  console.log("🚀 Starting Calendar watch...");

  const watch = await startCalendarWatch(tenantId);

  await prisma.googleIntegrationState.upsert({
    where: {
      tenantId,
    },

    create: {
      tenantId,

      calendarChannelId: watch.id,
      calendarResourceId: watch.resourceId,
      calendarExpiration: new Date(Number(watch.expiration)),
    },

    update: {
      calendarChannelId: watch.id,
      calendarResourceId: watch.resourceId,
      calendarExpiration: new Date(Number(watch.expiration)),
    },
  });

  console.log("✅ Calendar watch saved");
}
