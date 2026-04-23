#!/usr/bin/env node
/**
 * Martus MCP Server
 *
 * Exposes the Martus budgeting/reporting API as MCP tools. Read-only v0.1:
 * every tool is a GET.
 *
 * Two-tenant pattern: run this process twice, once per tenant, with different
 * MARTUS_API_TOKEN env values. See README.md.
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { MartusProvider } from "./provider.js";

// --- Configuration ---
const MARTUS_API_TOKEN = process.env.MARTUS_API_TOKEN;
const MARTUS_BASE_URL =
  process.env.MARTUS_BASE_URL || "https://prod5.martus.app/api";
const MARTUS_TENANT_LABEL = process.env.MARTUS_TENANT_LABEL || "martus";

if (!MARTUS_API_TOKEN) {
  console.error(
    `[${MARTUS_TENANT_LABEL}] Error: MARTUS_API_TOKEN environment variable is required`
  );
  process.exit(1);
}

// --- Initialize provider ---
const provider = MartusProvider.getInstance(
  MARTUS_BASE_URL,
  MARTUS_API_TOKEN,
  MARTUS_TENANT_LABEL
);

// --- Create MCP server ---
const server = new McpServer({
  name: MARTUS_TENANT_LABEL,
  version: "0.1.0",
});

// Helper — every tool wraps its response as a stringified JSON text block.
function asJson(result: unknown) {
  return {
    content: [{ type: "text" as const, text: JSON.stringify(result, null, 2) }],
  };
}

// =========================================================================
// ACCOUNTS TOOLS
// =========================================================================

server.tool(
  "list-accounts",
  "Paged list of general ledger accounts in this Martus tenant. 1000 per page. Use to explore the chart of accounts or look up an account number/name.",
  {
    Page: z.number().int().min(1).describe("Page number (1-based)"),
  },
  async ({ Page }) => asJson(await provider.accounts.list({ Page }))
);

server.tool(
  "list-account-categories",
  "Paged list of account categories in this Martus tenant. Categories group general ledger accounts for reporting.",
  {
    Page: z.number().int().min(1).describe("Page number (1-based)"),
  },
  async ({ Page }) => asJson(await provider.accounts.categories({ Page }))
);

server.tool(
  "list-account-reporting-groups",
  "Paged list of account reporting groups in this Martus tenant.",
  {
    Page: z.number().int().min(1).describe("Page number (1-based)"),
  },
  async ({ Page }) =>
    asJson(await provider.accounts.reportingGroups({ Page }))
);

// =========================================================================
// BUDGETS & ACTUALS TOOLS
// =========================================================================

server.tool(
  "list-budgets",
  "Paged list of budgets in this Martus tenant. Optionally filter by fiscal Year. Identifies which budget is default for Planner or Dashboard and which contains actuals.",
  {
    Page: z.number().int().min(1).describe("Page number (1-based)"),
    Year: z
      .number()
      .int()
      .optional()
      .describe("Filter to a specific fiscal year (optional)"),
  },
  async ({ Page, Year }) => asJson(await provider.budgets.list({ Page, Year }))
);

server.tool(
  "get-budget-data",
  "Return the actuals/planned numbers for a budget (and optionally a specific worksheet). This is the endpoint to call when a user asks 'what's in the budget'.",
  {
    BudgetId: z.number().int().optional().describe("Budget ID"),
    WorksheetId: z.number().int().optional().describe("Worksheet ID (optional)"),
  },
  async (params) => asJson(await provider.budgets.data(params))
);

server.tool(
  "list-budget-worksheets",
  "Paged list of worksheets within a given budget.",
  {
    BudgetId: z.number().int().describe("Budget ID"),
    Page: z.number().int().min(1).describe("Page number (1-based)"),
  },
  async (params) => asJson(await provider.budgets.worksheets(params))
);

server.tool(
  "list-budget-worksheet-lines",
  "Paged list of line items for a budget/worksheet combination. Returns per-line account + line-dimension values.",
  {
    BudgetId: z.number().int().optional().describe("Budget ID (optional)"),
    WorksheetId: z
      .number()
      .int()
      .optional()
      .describe("Worksheet ID (optional)"),
    Page: z.number().int().min(1).describe("Page number (1-based)"),
  },
  async (params) => asJson(await provider.budgets.worksheetLines(params))
);

server.tool(
  "list-budget-spws",
  "Paged list of Static Period Worksheets (SPWs) within a given budget. SPWs hold per-period budget data.",
  {
    BudgetId: z.number().int().describe("Budget ID"),
    Page: z.number().int().min(1).describe("Page number (1-based)"),
  },
  async (params) => asJson(await provider.budgets.spws(params))
);

server.tool(
  "list-budget-spw-lines",
  "Paged list of line items for a budget/SPW combination.",
  {
    BudgetId: z.number().int().optional().describe("Budget ID (optional)"),
    SpwId: z.number().int().optional().describe("SPW ID (optional)"),
    Page: z.number().int().min(1).describe("Page number (1-based)"),
  },
  async (params) => asJson(await provider.budgets.spwLines(params))
);

// =========================================================================
// DIMENSIONS TOOLS
// =========================================================================

server.tool(
  "list-dimensions",
  "Paged list of dimensions defined in this Martus tenant. Dimensions let you slice budget data beyond the chart-of-accounts axis (e.g., site, fund, department).",
  {
    Page: z.number().int().min(1).describe("Page number (1-based)"),
  },
  async ({ Page }) => asJson(await provider.dimensions.list({ Page }))
);

server.tool(
  "list-dimension-items",
  "Paged list of values (items) within a single dimension. Use this to enumerate sites, funds, etc.",
  {
    DimensionId: z.number().int().describe("Dimension ID"),
    Page: z.number().int().min(1).describe("Page number (1-based)"),
  },
  async (params) => asJson(await provider.dimensions.items(params))
);

// =========================================================================
// START SERVER
// =========================================================================

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error(
    `[${MARTUS_TENANT_LABEL}] MCP server connected · base=${MARTUS_BASE_URL}`
  );
}

main().catch((error) => {
  console.error(`[${MARTUS_TENANT_LABEL}] Fatal error:`, error);
  process.exit(1);
});
