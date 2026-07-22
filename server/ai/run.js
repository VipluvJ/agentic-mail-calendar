import fs from "fs";
import path from "path";

import { run } from "@openai/agents";

import { createAssistant } from "./agents/assistant";
import { buildRuntimeContext } from "./context/builder";
import { logAgentRun } from "./logging/logger";
import { interpretToolResult } from "./interpreters/toolResult";

export async function runAgent({ context, input }) {
  console.log("Tenant:", context.tenantId);

  const started = Date.now();

  const agent = createAssistant(context.tenantId);

  const runtimeContext = buildRuntimeContext({
    tenantId: context.tenantId,
  });

  const conversation = input
    .map((message) => {
      return `${message.role.toUpperCase()}:\n${message.content}`;
    })
    .join("\n\n");

  const result = await run(
    agent,
    `
${runtimeContext}

Conversation:

${conversation}
`,
  );

  // Save the full execution
  fs.writeFileSync(
    path.join(process.cwd(), "agent-output.json"),
    JSON.stringify(result.state._generatedItems, null, 2),
  );

  logAgentRun({
    tenantId: context.tenantId,
    input,
    output: result.finalOutput,
    duration: Date.now() - started,
  });

  // // Debug tool outputs
  // const outputs = result.state._generatedItems.filter(
  //   (item) => item.type === "tool_call_output_item",
  // );

  const outputs = result.state._generatedItems.filter(
    (item) =>
      item.type === "tool_call_output_item" ||
      item.type === "tool_call_item" ||
      item.type === "reasoning_item",
  );

  const lastOutput = outputs.at(-1);

  // for (const output of outputs) {
  //   console.log({
  //     name: output.rawItem.name,
  //     status: output.rawItem.status,
  //     output: output.output,
  //   });
  // }

  if (!lastOutput) {
    console.log("No tool output for this request.");
    return result.finalOutput;
  }

  // console.log("LAST TOOL OUTPUT:");
  // console.dir(lastOutput, { depth: null });
  // console.log("\n========== GENERATED ITEMS ==========");
  // console.dir(result.state._generatedItems, { depth: null });

  // console.log("\n========== FINAL OUTPUT ==========");
  // console.dir(result.finalOutput, { depth: null });

  // console.log("\n========== LAST TOOL OUTPUT ==========");
  // console.dir(lastOutput, { depth: null });

  const interpreted = interpretToolResult(lastOutput.output);

  // console.log("INTERPRETED:", interpreted);

  if (interpreted) {
    return interpreted.message;
  }

  return result.finalOutput;
}
