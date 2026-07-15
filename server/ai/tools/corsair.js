import { OpenAIAgentsProvider } from "@corsair-dev/mcp";
import { tool } from "@openai/agents";

import { corsair } from "../../../lib/corsair";

const provider = new OpenAIAgentsProvider();

export function buildCorsairTools(tenantId) {
  const tenant = corsair.withTenant(tenantId);

  return provider.build({
    corsair: tenant,

    tool,
  });
}
