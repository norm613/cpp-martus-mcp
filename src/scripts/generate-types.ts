/**
 * generate-types.ts — Reads swagger.json and generates TypeScript interfaces +
 * Zod schemas for every Martus endpoint.
 *
 * Ported from cpp-espace-mcp/src/scripts/generate-types.ts and adapted for:
 *   - OpenAPI 3.1 (inline response schemas, not shared `definitions`)
 *   - The `type: ["null", "integer"]` form used by Martus for nullable fields
 *
 * Each endpoint gets three pairs:
 *   <OpId>Params       — Zod + TS for query parameters (tool input)
 *   <OpId>Item         — Zod + TS for a single Items[] row in the response
 *   <OpId>Response     — Zod + TS for the full paginated response envelope
 *
 * Usage: npx tsx src/scripts/generate-types.ts
 */

import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const SWAGGER_PATH = join(__dirname, "../../swagger.json");
const OUTPUT_DIR = join(__dirname, "../models");

interface JsonSchema {
  type?: string | string[];
  format?: string;
  description?: string;
  $ref?: string;
  items?: JsonSchema;
  properties?: Record<string, JsonSchema>;
  required?: string[];
  enum?: (string | number)[];
}

interface Parameter {
  name: string;
  in: string;
  required?: boolean;
  description?: string;
  schema?: JsonSchema;
}

interface Operation {
  operationId?: string;
  summary?: string;
  description?: string;
  tags?: string[];
  parameters?: Parameter[];
  responses?: Record<string, { content?: Record<string, { schema?: JsonSchema }> }>;
}

function normalizeType(t: string | string[] | undefined): {
  base: string;
  nullable: boolean;
} {
  if (!t) return { base: "unknown", nullable: false };
  if (Array.isArray(t)) {
    const withoutNull = t.filter((x) => x !== "null");
    return { base: withoutNull[0] || "unknown", nullable: t.includes("null") };
  }
  return { base: t, nullable: false };
}

function tsType(prop: JsonSchema): string {
  const { base, nullable } = normalizeType(prop.type);
  let rendered: string;
  switch (base) {
    case "integer":
    case "number":
      rendered = "number";
      break;
    case "boolean":
      rendered = "boolean";
      break;
    case "string":
      if (prop.enum) rendered = prop.enum.map((e) => `"${e}"`).join(" | ");
      else rendered = "string";
      break;
    case "array":
      rendered = prop.items ? `${tsType(prop.items)}[]` : "unknown[]";
      break;
    case "object":
      if (prop.properties) {
        const entries = Object.entries(prop.properties).map(([k, v]) => {
          const req = prop.required?.includes(k) ?? false;
          return `${k}${req ? "" : "?"}: ${tsType(v)}`;
        });
        rendered = `{ ${entries.join("; ")} }`;
      } else {
        rendered = "Record<string, unknown>";
      }
      break;
    default:
      rendered = "unknown";
  }
  return nullable ? `${rendered} | null` : rendered;
}

function zodType(prop: JsonSchema, required: boolean): string {
  const { base, nullable } = normalizeType(prop.type);
  let z: string;
  switch (base) {
    case "integer":
      z = "z.number().int()";
      break;
    case "number":
      z = "z.number()";
      break;
    case "boolean":
      z = "z.boolean()";
      break;
    case "string":
      if (prop.enum) z = `z.enum([${prop.enum.map((e) => `"${e}"`).join(", ")}])`;
      else z = "z.string()";
      break;
    case "array":
      z = prop.items ? `z.array(${zodType(prop.items, true)})` : "z.array(z.unknown())";
      break;
    case "object":
      if (prop.properties) {
        const entries = Object.entries(prop.properties).map(([k, v]) => {
          const req = prop.required?.includes(k) ?? false;
          return `${k}: ${zodType(v, req)}`;
        });
        z = `z.object({ ${entries.join(", ")} })`;
      } else {
        z = "z.record(z.unknown())";
      }
      break;
    default:
      z = "z.unknown()";
  }
  if (nullable) z = `${z}.nullable()`;
  if (!required) z = `${z}.optional()`;
  return z;
}

function renderInterface(name: string, schema: JsonSchema): string {
  const lines: string[] = [];
  if (schema.description) lines.push(`/** ${schema.description} */`);
  lines.push(`export interface ${name} {`);
  const required = new Set(schema.required || []);
  for (const [propName, prop] of Object.entries(schema.properties || {})) {
    const opt = required.has(propName) ? "" : "?";
    if (prop.description) lines.push(`  /** ${prop.description} */`);
    lines.push(`  ${propName}${opt}: ${tsType(prop)};`);
  }
  lines.push("}");
  return lines.join("\n");
}

function renderZod(name: string, schema: JsonSchema): string {
  const lines: string[] = [];
  lines.push(`export const ${name}Schema = z.object({`);
  const required = new Set(schema.required || []);
  for (const [propName, prop] of Object.entries(schema.properties || {})) {
    lines.push(`  ${propName}: ${zodType(prop, required.has(propName))},`);
  }
  lines.push("});");
  return lines.join("\n");
}

function paramsAsSchema(parameters: Parameter[]): JsonSchema {
  const properties: Record<string, JsonSchema> = {};
  const required: string[] = [];
  for (const p of parameters) {
    if (!p.schema) continue;
    properties[p.name] = { ...p.schema, description: p.description };
    if (p.required) required.push(p.name);
  }
  return { type: "object", properties, required };
}

function responseItemSchema(op: Operation): JsonSchema | null {
  const resp200 = op.responses?.["200"]?.content?.["application/json"]?.schema;
  if (!resp200 || resp200.type !== "object") return null;
  const items = resp200.properties?.Items;
  if (!items || items.type !== "array" || !items.items) return null;
  return items.items;
}

function responseEnvelopeSchema(op: Operation, itemTypeName: string): JsonSchema | null {
  const resp200 = op.responses?.["200"]?.content?.["application/json"]?.schema;
  if (!resp200) return null;
  // Re-create a shallow envelope where Items is typed as array<ItemTypeName>.
  // We mark that by leaving the array's items schema with a description hook
  // that the render step replaces with a $ref-like reference.
  const envelope: JsonSchema = { type: "object", properties: {}, required: [] };
  for (const [k, v] of Object.entries(resp200.properties || {})) {
    if (k === "Items" && v.type === "array") {
      envelope.properties![k] = {
        type: "array",
        items: { type: "object", description: `__ITEM_REF__${itemTypeName}` },
      };
    } else {
      envelope.properties![k] = v;
    }
  }
  return envelope;
}

// Post-processing: replace the ITEM_REF placeholders with real imports.
function rewriteItemRefs(rendered: string, itemTypeName: string): string {
  return rendered.replace(
    /Record<string, unknown>/g,
    (_m) => itemTypeName
  );
}

function main() {
  console.log("Generating TypeScript types from Martus swagger.json…");

  const spec = JSON.parse(readFileSync(SWAGGER_PATH, "utf8"));
  const paths: Record<string, Record<string, Operation>> = spec.paths || {};

  const operations: Array<{ method: string; path: string; op: Operation }> = [];
  for (const [path, ops] of Object.entries(paths)) {
    for (const [method, op] of Object.entries(ops)) {
      if (["get", "post", "put", "patch", "delete"].includes(method)) {
        operations.push({ method, path, op });
      }
    }
  }

  console.log(`Found ${operations.length} operation(s)`);

  if (existsSync(OUTPUT_DIR)) {
    rmSync(OUTPUT_DIR, { recursive: true });
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });

  const barrelExports: string[] = [];

  for (const { method, path, op } of operations) {
    const opId = op.operationId;
    if (!opId) {
      console.warn(`  [skip] ${method.toUpperCase()} ${path} has no operationId`);
      continue;
    }

    const paramsSchema = paramsAsSchema(op.parameters || []);
    const itemSchema = responseItemSchema(op);
    const envelope = itemSchema ? responseEnvelopeSchema(op, `${opId}Item`) : null;

    // TS interfaces
    const tsLines: string[] = [
      `// ${method.toUpperCase()} ${path}`,
    ];
    if (op.summary) tsLines.push(`// ${op.summary.replace(/<[^>]+>/g, "").trim()}`);
    tsLines.push("");
    tsLines.push(renderInterface(`${opId}Params`, paramsSchema));
    if (itemSchema) {
      tsLines.push("");
      tsLines.push(renderInterface(`${opId}Item`, itemSchema));
    }
    if (envelope) {
      tsLines.push("");
      // For envelope, render Items as OpIdItem[] explicitly.
      tsLines.push(
        `export interface ${opId}Response {\n  TotalItems?: number;\n  CurrentPage?: number;\n  PageSize?: number;\n  TotalPages?: number;\n  Items?: ${opId}Item[];\n}`
      );
    }
    writeFileSync(join(OUTPUT_DIR, `${opId}.ts`), tsLines.join("\n") + "\n");

    // Zod schemas
    const zodLines: string[] = [`import { z } from "zod";`, ""];
    zodLines.push(`// ${method.toUpperCase()} ${path}`);
    zodLines.push("");
    zodLines.push(renderZod(`${opId}Params`, paramsSchema));
    if (itemSchema) {
      zodLines.push("");
      zodLines.push(renderZod(`${opId}Item`, itemSchema));
    }
    if (envelope) {
      zodLines.push("");
      zodLines.push(
        `export const ${opId}ResponseSchema = z.object({\n` +
          `  TotalItems: z.number().int().optional(),\n` +
          `  CurrentPage: z.number().int().optional(),\n` +
          `  PageSize: z.number().int().optional(),\n` +
          `  TotalPages: z.number().int().optional(),\n` +
          `  Items: z.array(${opId}ItemSchema).optional(),\n` +
          `});`
      );
    }
    writeFileSync(join(OUTPUT_DIR, `${opId}.schema.ts`), zodLines.join("\n") + "\n");

    barrelExports.push(`export type { ${opId}Params${itemSchema ? `, ${opId}Item, ${opId}Response` : ""} } from "./${opId}.js";`);
    barrelExports.push(
      `export { ${opId}ParamsSchema${itemSchema ? `, ${opId}ItemSchema, ${opId}ResponseSchema` : ""} } from "./${opId}.schema.js";`
    );

    console.log(
      `  ${opId} (${Object.keys(paramsSchema.properties || {}).length} params, ${
        itemSchema ? Object.keys(itemSchema.properties || {}).length : 0
      } item fields)`
    );

    // Suppress unused var warning
    void rewriteItemRefs;
  }

  writeFileSync(
    join(OUTPUT_DIR, "index.ts"),
    ["// Auto-generated barrel export — do not edit manually", "", ...barrelExports].join(
      "\n"
    ) + "\n"
  );

  console.log(`\nWrote ${operations.length * 2 + 1} files to ${OUTPUT_DIR}`);
}

main();
