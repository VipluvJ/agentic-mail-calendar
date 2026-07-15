export function buildRuntimeContext({ tenantId }) {
  return `
Runtime Context

Current Date:
${new Date().toLocaleDateString()}

Current Time:
${new Date().toLocaleTimeString()}

Timezone:
${Intl.DateTimeFormat().resolvedOptions().timeZone}

Tenant ID:
${tenantId}
`;
}
