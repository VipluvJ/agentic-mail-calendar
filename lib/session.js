import { headers } from "next/headers";
import { authInstance } from "../server/auth/authInstance";

export async function getSession() {
  return await authInstance.api.getSession({
    headers: await headers(),
  });
}
