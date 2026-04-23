import { z } from "zod";

// GET /Budgets.Spws

export const BudgetsSpwsParamsSchema = z.object({
  BudgetId: z.number().int(),
  Page: z.number().int(),
});

export const BudgetsSpwsItemSchema = z.object({
  Id: z.number().int().optional(),
  BudgetId: z.number().int().optional(),
  Name: z.string().optional(),
  Type: z.string().optional(),
  Code: z.string().optional(),
  WorksheetId: z.number().int().nullable().optional(),
});

export const BudgetsSpwsResponseSchema = z.object({
  TotalItems: z.number().int().optional(),
  CurrentPage: z.number().int().optional(),
  PageSize: z.number().int().optional(),
  TotalPages: z.number().int().optional(),
  Items: z.array(BudgetsSpwsItemSchema).optional(),
});
