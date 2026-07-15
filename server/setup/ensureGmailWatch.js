import { prisma } from "../../lib/db";
import { startGmailWatch } from "../gmail/startWatch";

export async function ensureGmailWatch(tenantId) {
  console.log("ensureGmailWatch");
  const state = await prisma.googleIntegrationState.findUnique({
    where: {
      tenantId,
    },
  });
  console.log(state);

  const now = new Date();
  console.log(now);

  if (state?.gmailWatchExpiration && state.gmailWatchExpiration > now) {
    console.log("✅ Gmail watch already active");

    return;
  }

  console.log("Starting Gmail watch...");

  const watch = await startGmailWatch(tenantId);

  await prisma.googleIntegrationState.upsert({
    where: {
      tenantId,
    },

    create: {
      tenantId,

      gmailHistoryId: watch.historyId,

      gmailWatchExpiration: new Date(Number(watch.expiration)),
    },

    update: {
      gmailHistoryId: watch.historyId,

      gmailWatchExpiration: new Date(Number(watch.expiration)),
    },
  });

  console.log("✅ Gmail watch saved");
}
