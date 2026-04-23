import { z } from "zod";

// GET /Budgets.Data

export const BudgetsDataParamsSchema = z.object({
  BudgetId: z.number().int().nullable().optional(),
  WorksheetId: z.number().int().nullable().optional(),
});
