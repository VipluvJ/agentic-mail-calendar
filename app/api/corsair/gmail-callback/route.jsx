import { handleOAuthCallback } from "../../../../server/oauth/handleOauthCallback";
import { startGmailWatch } from "../../../../server/gmail/startWatch";

export async function GET(req) {
  return handleOAuthCallback(req, {
    cookieName: "oauth_state",
    redirectUri: `${process.env.BETTER_AUTH_URL}/api/corsair/gmail-callback`,
    redirectTo: "/betterAuth/dashboard",
    afterConnect: async ({ tenantId }) => {
      await startGmailWatch(tenantId);
    },
  });
}
