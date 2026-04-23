import { z } from "zod";

// GET /Accounts.ReportingGroups

export const AccountsReportingGroupsParamsSchema = z.object({
  Page: z.number().int(),
});

export const AccountsReportingGroupsItemSchema = z.object({
  Id: z.number().int().optional(),
  Name: z.string().optional(),
  IsStats: z.boolean().optional(),
});

export const AccountsReportingGroupsResponseSchema = z.object({
  TotalItems: z.number().int().optional(),
  CurrentPage: z.number().int().optional(),
  PageSize: z.number().int().optional(),
  TotalPages: z.number().int().optional(),
  Items: z.array(AccountsReportingGroupsItemSchema).optional(),
});
