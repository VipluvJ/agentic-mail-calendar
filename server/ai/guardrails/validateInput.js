// server/ai/guardrails/validateInput.js

const MAX_MESSAGES = 30;
const MAX_MESSAGE_LENGTH = 8_000;
const MAX_TOTAL_LENGTH = 30_000;

const ALLOWED_ROLES = new Set(["user", "assistant"]);

/**
 * Validates and sanitizes messages before they are passed to the AI agent.
 *
 * Expected input:
 *
 * [
 *   {
 *     role: "user",
 *     content: "What's on my calendar?"
 *   }
 * ]
 *
 * Returns:
 *
 * {
 *   valid: true,
 *   messages: [...]
 * }
 *
 * or
 *
 * {
 *   valid: false,
 *   error: "..."
 * }
 */
export function validateAIInput(messages) {
  // ---------------------------------------------------------
  // 1. Messages must be an array
  // ---------------------------------------------------------

  if (!Array.isArray(messages)) {
    return invalid("Messages must be an array");
  }

  // ---------------------------------------------------------
  // 2. At least one message is required
  // ---------------------------------------------------------

  if (messages.length === 0) {
    return invalid("At least one message is required");
  }

  // ---------------------------------------------------------
  // 3. Prevent huge conversation histories
  // ---------------------------------------------------------

  if (messages.length > MAX_MESSAGES) {
    return invalid(`Too many messages. Maximum allowed is ${MAX_MESSAGES}`);
  }

  let totalLength = 0;
  const sanitizedMessages = [];

  // ---------------------------------------------------------
  // 4. Validate every message
  // ---------------------------------------------------------

  for (let index = 0; index < messages.length; index++) {
    const message = messages[index];

    // Message must be a plain object
    if (!message || typeof message !== "object" || Array.isArray(message)) {
      return invalid(`Message ${index + 1} is invalid`);
    }

    // -------------------------------------------------------
    // Role validation
    // -------------------------------------------------------

    if (typeof message.role !== "string" || !ALLOWED_ROLES.has(message.role)) {
      return invalid(`Message ${index + 1} has an invalid role`);
    }

    // -------------------------------------------------------
    // Content validation
    // -------------------------------------------------------

    if (typeof message.content !== "string") {
      return invalid(`Message ${index + 1} content must be a string`);
    }

    const content = message.content.trim();

    if (!content) {
      return invalid(`Message ${index + 1} cannot be empty`);
    }

    // -------------------------------------------------------
    // Individual message size
    // -------------------------------------------------------

    if (content.length > MAX_MESSAGE_LENGTH) {
      return invalid(
        `Message ${index + 1} exceeds the ${MAX_MESSAGE_LENGTH} character limit`,
      );
    }

    totalLength += content.length;

    // -------------------------------------------------------
    // Total conversation size
    // -------------------------------------------------------

    if (totalLength > MAX_TOTAL_LENGTH) {
      return invalid(
        `Conversation exceeds the ${MAX_TOTAL_LENGTH} character limit`,
      );
    }

    // -------------------------------------------------------
    // Only keep properties we trust
    // -------------------------------------------------------

    sanitizedMessages.push({
      role: message.role,
      content,
    });
  }

  // ---------------------------------------------------------
  // 5. Last message should come from the user
  // ---------------------------------------------------------

  const lastMessage = sanitizedMessages[sanitizedMessages.length - 1];

  if (lastMessage.role !== "user") {
    return invalid("The last message must be from the user");
  }

  // ---------------------------------------------------------
  // Valid
  // ---------------------------------------------------------

  return {
    valid: true,
    messages: sanitizedMessages,
  };
}

function invalid(error) {
  return {
    valid: false,
    error,
  };
}
