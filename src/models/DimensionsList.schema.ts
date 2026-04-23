import { z } from "zod";

// GET /Dimensions.List

export const DimensionsListParamsSchema = z.object({
  Page: z.number().int(),
});

export const DimensionsListItemSchema = z.object({
  Id: z.number().int().optional(),
  Name: z.string().optional(),
  Entity: z.string().optional(),
  Type: z.string().optional(),
  Ordinal: z.number().int().optional(),
  IsBudgetable: z.boolean().optional(),
});

export const DimensionsListResponseSchema = z.object({
  TotalItems: z.number().int().optional(),
  CurrentPage: z.number().int().optional(),
  PageSize: z.number().int().optional(),
  TotalPages: z.number().int().optional(),
  Items: z.array(DimensionsListItemSchema).optional(),
});
