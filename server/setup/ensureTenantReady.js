import { ensureCalendarWatch } from "./ensureCalendarWatch";
import { ensureGmailWatch } from "./ensureGmailWatch";

export async function ensureTenantReady(tenantId) {
  await ensureGmailWatch(tenantId);
  await ensureCalendarWatch(tenantId);
}
