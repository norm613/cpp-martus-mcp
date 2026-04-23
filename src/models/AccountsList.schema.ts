import { z } from "zod";

// GET /Accounts.List

export const AccountsListParamsSchema = z.object({
  Page: z.number().int(),
});

export const AccountsListItemSchema = z.object({
  Id: z.number().int().optional(),
  Num: z.string().optional(),
  Name: z.string().optional(),
  ExternalId: z.string().optional(),
  AccountType: z.string().optional(),
  AccountSubType: z.string().optional(),
  AccountCategory: z.string().optional(),
  Inactive: z.boolean().optional(),
  Restricted: z.boolean().optional(),
  Exclude: z.boolean().optional(),
  Donation: z.boolean().optional(),
  LimitDrilldown: z.boolean().optional(),
  InvertValues: z.boolean().optional(),
  CategoryId: z.number().int().nullable().optional(),
  AssociatedDimensionId: z.number().int().nullable().optional(),
});

export const AccountsListResponseSchema = z.object({
  TotalItems: z.number().int().optional(),
  CurrentPage: z.number().int().optional(),
  PageSize: z.number().int().optional(),
  TotalPages: z.number().int().optional(),
  Items: z.array(AccountsListItemSchema).optional(),
});
