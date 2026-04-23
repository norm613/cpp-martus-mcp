import { z } from "zod";

// GET /Dimensions.Items

export const DimensionsItemsParamsSchema = z.object({
  DimensionId: z.number().int(),
  Page: z.number().int(),
});

export const DimensionsItemsItemSchema = z.object({
  Id: z.number().int().optional(),
  DimensionId: z.number().int().optional(),
  Name: z.string().optional(),
  Num: z.string().optional(),
  ExternalId: z.string().optional(),
  ParentId: z.number().int().nullable().optional(),
  ParentName: z.string().optional(),
  Exclude: z.boolean().optional(),
  Inactive: z.boolean().optional(),
});

export const DimensionsItemsResponseSchema = z.object({
  TotalItems: z.number().int().optional(),
  CurrentPage: z.number().int().optional(),
  PageSize: z.number().int().optional(),
  TotalPages: z.number().int().optional(),
  Items: z.array(DimensionsItemsItemSchema).optional(),
});
