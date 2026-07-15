import { handleOAuthCallback } from "../../../../server/oauth/handleOauthCallback";
import { startCalendarWatch } from "../../../../server/calendar/startWatch";

export async function GET(req) {
  return handleOAuthCallback(req, {
    cookieName: "calendar_oauth_state",
    redirectUri: `${process.env.BETTER_AUTH_URL}/api/corsair/calendar-callback`,
    redirectTo: "/betterAuth/dashboard",
    afterConnect: async ({ tenantId }) => {
      startCalendarWatch(tenantId);
    },
  });
}
