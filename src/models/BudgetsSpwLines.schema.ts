import { z } from "zod";

// GET /Budgets.SpwLines

export const BudgetsSpwLinesParamsSchema = z.object({
  BudgetId: z.number().int().nullable().optional(),
  SpwId: z.number().int().nullable().optional(),
  Page: z.number().int(),
});

export const BudgetsSpwLinesItemSchema = z.object({
  Id: z.number().int().optional(),
  SpwId: z.number().int().optional(),
  Name: z.string().optional(),
  Type: z.string().optional(),
  WorksheetId: z.number().int().nullable().optional(),
  SourceTemplateId: z.number().int().nullable().optional(),
  ReportingGroupId: z.number().int().nullable().optional(),
  Formula: z.string().optional(),
  AccountId: z.number().int().nullable().optional(),
  LineDim1: z.number().int().nullable().optional(),
  LineDim2: z.number().int().nullable().optional(),
  LineDim3: z.number().int().nullable().optional(),
  Month1: z.number().optional(),
  Month2: z.number().optional(),
  Month3: z.number().optional(),
  Month4: z.number().optional(),
  Month5: z.number().optional(),
  Month6: z.number().optional(),
  Month7: z.number().optional(),
  Month8: z.number().optional(),
  Month9: z.number().optional(),
  Month10: z.number().optional(),
  Month11: z.number().optional(),
  Month12: z.number().optional(),
  Note1: z.string().optional(),
  Note2: z.string().optional(),
  Note3: z.string().optional(),
  Note4: z.string().optional(),
  Note5: z.string().optional(),
  Note6: z.string().optional(),
  Note7: z.string().optional(),
  Note8: z.string().optional(),
  Note9: z.string().optional(),
  Note10: z.string().optional(),
  Note11: z.string().optional(),
  Note12: z.string().optional(),
});

export const BudgetsSpwLinesResponseSchema = z.object({
  TotalItems: z.number().int().optional(),
  CurrentPage: z.number().int().optional(),
  PageSize: z.number().int().optional(),
  TotalPages: z.number().int().optional(),
  Items: z.array(BudgetsSpwLinesItemSchema).optional(),
});
