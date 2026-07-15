// export function interpretToolResult(toolOutput) {
//   if (!toolOutput) return null;

//   const output =
//     typeof toolOutput === "string" ? toolOutput : JSON.stringify(toolOutput);

//   try {
//     const parsed = JSON.parse(output);

//     if (Array.isArray(parsed.labelIds) && parsed.labelIds.includes("SENT")) {
//       return {
//         success: true,
//         message: "✅ Email sent successfully.",
//       };
//     }
//   } catch {}

//   return null;
// }
export function interpretToolResult(toolOutput) {
  if (!toolOutput || toolOutput === "null") {
    console.log("RAW TOOL OUTPUT:");
    console.log(toolOutput);

    return null;
  }

  try {
    const parsed =
      typeof toolOutput === "string" ? JSON.parse(toolOutput) : toolOutput;

    console.log("PARSED:");
    console.dir(parsed, { depth: null });

    if (
      parsed &&
      Array.isArray(parsed.labelIds) &&
      parsed.labelIds.includes("SENT")
    ) {
      return {
        success: true,
        message: "✅ Email sent successfully.",
      };
    }

    return null;
  } catch (err) {
    console.error("Failed to parse tool output:", err);
    return null;
  }
}
