import { z } from "zod";

// GET /Budgets.WorksheetLines

export const BudgetsWorksheetLinesParamsSchema = z.object({
  BudgetId: z.number().int().nullable().optional(),
  WorksheetId: z.number().int().nullable().optional(),
  Page: z.number().int(),
});

export const BudgetsWorksheetLinesItemSchema = z.object({
  Id: z.number().int().optional(),
  WorksheetId: z.number().int().optional(),
  AccountId: z.number().int().optional(),
  LineDim1: z.number().int().nullable().optional(),
  LineDim2: z.number().int().nullable().optional(),
  LineDim3: z.number().int().nullable().optional(),
  Datas: z.array(z.object({ Month: z.string().optional(), Value: z.number().optional(), Note: z.string().optional() })).optional(),
});

export const BudgetsWorksheetLinesResponseSchema = z.object({
  TotalItems: z.number().int().optional(),
  CurrentPage: z.number().int().optional(),
  PageSize: z.number().int().optional(),
  TotalPages: z.number().int().optional(),
  Items: z.array(BudgetsWorksheetLinesItemSchema).optional(),
});
