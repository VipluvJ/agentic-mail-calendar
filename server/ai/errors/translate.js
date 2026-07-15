export function translateAgentError(error) {
  const message = String(error);

  if (message.includes("invalid_grant")) {
    return "Your Google connection has expired. Please reconnect it from the dashboard.";
  }

  if (message.includes("Unauthorized")) {
    return "Please sign in again.";
  }

  if (message.includes("quota")) {
    return "OpenAI quota exceeded.";
  }

  return "Something went wrong while completing your request.";
}
