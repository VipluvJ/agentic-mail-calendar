import { corsair } from "../../lib/corsair";

export async function startGmailWatch(tenantId) {
  console.log("startGmailWatch");
  const tenant = corsair.withTenant(tenantId);

  const accessToken = await tenant.gmail.keys.get_access_token();

  const topicName = `projects/${process.env.GMAIL_PROJECT_ID}/topics/gmail-events`;

  const response = await fetch(
    "https://gmail.googleapis.com/gmail/v1/users/me/watch",
    {
      method: "POST",

      headers: {
        Authorization: `Bearer ${accessToken}`,

        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        topicName,

        labelIds: ["INBOX"],
      }),
    },
  );

  const body = await response.text();

  // console.log("Status:", response.status);
  // console.log("Response Body:", body);

  if (!response.ok) {
    throw new Error(body);
  }

  return JSON.parse(body);
}
