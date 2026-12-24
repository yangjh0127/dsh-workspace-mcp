import * as currentClient from "@deepseek-ai/dsh-mcp-client";
import * as legacyClient from "@deepseek-ai/dsh-mcp-client-legacy";

/** The 0.3 tool registry exposes getAll; 0.2 exposes schemas instead. */
export function mcpClientFor(tools: { getAll?: unknown; schemas?: unknown }) {
  return typeof tools.getAll !== "function" && typeof tools.schemas === "function"
    ? legacyClient
    : currentClient;
}
