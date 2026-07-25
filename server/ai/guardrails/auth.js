import { authInstance } from "../../auth/authInstance";

export async function authenticateAgentRequest(requestHeaders) {
  const session = await authInstance.api.getSession({
    headers: requestHeaders,
  });

  if (!session?.user?.id) {
    return null;
  }

  return {
    session,
    userId: session.user.id,
    tenantId: session.user.id,
  };
}
