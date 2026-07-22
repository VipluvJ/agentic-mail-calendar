import crypto from "crypto";
import { corsair } from "../../lib/corsair";

export async function startCalendarWatch(tenantId) {
  const tenant = corsair.withTenant(tenantId);

  const accessToken = await tenant.googlecalendar.keys.get_access_token();

  const events = await tenant.googlecalendar.api.events.getMany({
    maxResults: 1,
  });

  // console.log(events);

  if (!accessToken) {
    throw new Error("No Calendar access token found.");
  }

  const channelId = crypto.randomUUID();

  const webhookUrl = `${process.env.BETTER_AUTH_URL}/api/webhooks/calendar-webhooks`;
  // console.log("Calendar Token:", accessToken);
  const response = await fetch(
    "https://www.googleapis.com/calendar/v3/calendars/primary/events/watch",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: channelId,
        type: "web_hook",
        address: webhookUrl,
      }),
    },
  );

  const body = await response.text();

  // console.log("Calendar Watch Status:", response.status);
  // console.log("Calendar Watch Response:", body);

  if (!response.ok) {
    throw new Error(body);
  }

  const data = JSON.parse(body);

  // console.log("✅ Calendar watch started");
  // console.log(data);

  return data;
}
