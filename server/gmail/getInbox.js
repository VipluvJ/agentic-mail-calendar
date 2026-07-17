import { corsair } from "../../lib/corsair";

export async function getInbox(userId) {
  const tenant = corsair.withTenant(userId);

  const response = await tenant.gmail.api.messages.list({
    maxResults: 20,
  });

  return response;
}
