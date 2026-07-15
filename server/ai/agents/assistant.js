import { Agent } from "@openai/agents";

import { buildCorsairTools } from "../tools/corsair";

import { SYSTEM_PROMPT } from "../config/instruction";
import { DEFAULT_MODEL } from "../config/model";

export function createAssistant(tenantId) {
  return new Agent({
    name: "Email Assistant",

    model: DEFAULT_MODEL,

    instructions: SYSTEM_PROMPT,

    tools: buildCorsairTools(tenantId),
  });
}
