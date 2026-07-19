import { OpenAIAgentsProvider } from "@corsair-dev/mcp";
import { tool } from "@openai/agents";

import { corsair } from "../../../lib/corsair";

const provider = new OpenAIAgentsProvider();

export function buildCorsairTools(tenantId) {
  console.log("\n========== BUILDING CORSAIR TOOLS ==========");
  console.log("Tenant ID:", tenantId);

  const tenant = corsair.withTenant(tenantId);

  const tools = provider.build({
    corsair: tenant,
    tool,
  });

  console.log("Number of tools:", tools.length);

  tools.forEach((t, index) => {
    console.log(`${index + 1}. ${t.name}`);
  });

  return tools;
}
