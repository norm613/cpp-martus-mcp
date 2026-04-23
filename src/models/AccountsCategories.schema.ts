import { z } from "zod";

// GET /Accounts.Categories

export const AccountsCategoriesParamsSchema = z.object({
  Page: z.number().int(),
});

export const AccountsCategoriesItemSchema = z.object({
  Id: z.number().int().optional(),
  Name: z.string().optional(),
  ParentId: z.number().int().nullable().optional(),
});

export const AccountsCategoriesResponseSchema = z.object({
  TotalItems: z.number().int().optional(),
  CurrentPage: z.number().int().optional(),
  PageSize: z.number().int().optional(),
  TotalPages: z.number().int().optional(),
  Items: z.array(AccountsCategoriesItemSchema).optional(),
});
