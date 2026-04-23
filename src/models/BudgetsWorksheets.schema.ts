import { z } from "zod";

// GET /Budgets.Worksheets

export const BudgetsWorksheetsParamsSchema = z.object({
  BudgetId: z.number().int(),
  Page: z.number().int(),
});

export const BudgetsWorksheetsItemSchema = z.object({
  Id: z.number().int().optional(),
  BudgetId: z.number().int().optional(),
  SheetDim1: z.number().int().nullable().optional(),
  SheetDim2: z.number().int().nullable().optional(),
  SheetDim3: z.number().int().nullable().optional(),
  SheetDim4: z.number().int().nullable().optional(),
  SheetDim5: z.number().int().nullable().optional(),
  GainLossTarget: z.number().nullable().optional(),
});

export const BudgetsWorksheetsResponseSchema = z.object({
  TotalItems: z.number().int().optional(),
  CurrentPage: z.number().int().optional(),
  PageSize: z.number().int().optional(),
  TotalPages: z.number().int().optional(),
  Items: z.array(BudgetsWorksheetsItemSchema).optional(),
});
