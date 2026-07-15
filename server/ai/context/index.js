export function createAgentContext({ tenantId, userId, requestId }) {
  return {
    tenantId,
    userId,
    requestId,
  };
}

export { buildRuntimeContext } from "./builder";
