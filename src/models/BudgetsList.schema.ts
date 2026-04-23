import { z } from "zod";

// GET /Budgets.List

export const BudgetsListParamsSchema = z.object({
  Year: z.number().int().nullable().optional(),
  Page: z.number().int(),
});

export const BudgetsListItemSchema = z.object({
  Id: z.number().int().optional(),
  Year: z.number().int().optional(),
  Name: z.string().optional(),
  Actuals: z.boolean().optional(),
  PlannerDefault: z.boolean().optional(),
  DashboardDefault: z.boolean().optional(),
});

export const BudgetsListResponseSchema = z.object({
  TotalItems: z.number().int().optional(),
  CurrentPage: z.number().int().optional(),
  PageSize: z.number().int().optional(),
  TotalPages: z.number().int().optional(),
  Items: z.array(BudgetsListItemSchema).optional(),
});
