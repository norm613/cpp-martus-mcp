# CLAUDE.md — cpp-martus-mcp Development Guide

Instructions for a Claude Code session working on this repo (not for the MCP's runtime behavior — that's enforced by the tool surface itself).

## Martus Data Safety — MANDATORY

Martus is a **reporting and budgeting layer** over CPP's accounting data. v0.1 of this MCP is **read-only** — every tool is a `GET`. If future versions grow write tools:

1. **Stop** before executing.
2. **Show the user** exactly what will be created/modified (tenant, account, amount, budget).
3. **Wait for explicit confirmation** before proceeding.

A mistake in Martus can propagate back to the upstream ledger if anyone downstream trusts Martus as authoritative for a report. Treat writes with the same care as direct QuickBooks writes.

## Architecture

```
src/index.ts                  MCP tool definitions (stdio transport)
src/provider.ts               Singleton — composes the client + services
src/client/
  http-client.ts              Generic HTTP w/ automatic Token header injection
  martus-client.ts            Thin auth-aware wrapper (no token refresh — Martus uses static API tokens, not JWT)
src/services/
  accounts.service.ts         /Accounts.* endpoints
  budgets.service.ts          /Budgets.* endpoints
  dimensions.service.ts       /Dimensions.* endpoints
  index.ts                    Barrel
src/models/                   Auto-generated from swagger.json — do NOT edit by hand
  <OpId>.ts                   Per-endpoint request + response-item interfaces
  <OpId>.schema.ts            Per-endpoint Zod schemas for the same
  index.ts                    Barrel
src/scripts/
  generate-types.ts           Reads ../swagger.json, emits the models/ folder

swagger.json                  Archived copy of the OpenAPI 3.1 spec; refreshed
                              alongside the KB pack's schema refresh
```

## Auth model

Martus uses a static API token passed as the `Token: <token>` header on every request. There is **no** token exchange step (unlike eSpace's API-key → JWT flow). That keeps the auth layer simple:

```ts
headers["Token"] = process.env.MARTUS_API_TOKEN;
```

Each registration of this MCP (martus-cpp, martus-ann) runs in its own process with its own env var, so there's no multi-tenant routing inside the code.

## Two-Registration Pattern

One codebase, two tenants. Registered in each vault's `.mcp.json` twice with different env values — follows the precedent set by `mp` / `mp-sandbox`. See README.

## Adding a New Tool

1. If the endpoint is new in the Martus spec, re-run `npm run generate:types` to refresh `src/models/`.
2. Add a method to the relevant service in `src/services/<resource>.service.ts`.
3. Register the tool in `src/index.ts` with a Zod input schema matching the endpoint's query params.
4. Keep descriptions action-oriented so Claude picks the right tool without needing to read the code.
5. Update README's tool table.

## Dependency Discipline

- `@modelcontextprotocol/sdk` — MCP transport + types
- `zod` — input validation
- `tsx` / `typescript` — dev tooling

Do not add dependencies casually. The server is intentionally small and thin.

## Don't

- Don't commit `.env`, `.env.cpp`, `.env.ann`, or any file containing real credentials.
- Don't add tools that bypass the service layer (raw `fetch` to Martus in `src/index.ts`). The HttpClient exists so all requests go through one auth + error path.
- Don't hand-edit `src/models/` — regenerate from `swagger.json` via `npm run generate:types`.
