import { authInstance } from "../../../../server/auth/authInstance";
import { toNextJsHandler } from "better-auth/next-js";

export const { GET, POST } = toNextJsHandler(authInstance);
