/**
 * BudgetsService — /Budgets.* endpoints.
 *
 * Budgets, Worksheets (Worksheets + their lines), and Spws (Static Period
 * Worksheets + their lines). `Budgets.Data` returns the actuals/planned numbers
 * themselves.
 */

import { MartusClient } from "../client/martus-client.js";

export class BudgetsService {
  constructor(private client: MartusClient) {}

  /** GET /Budgets.List — paged list of budgets. Optional Year filter. */
  async list(params: { Page: number; Year?: number }) {
    return this.client.getHttpClient().get("/Budgets.List", params);
  }

  /** GET /Budgets.Data — budget/actuals data for a budget + optional worksheet. */
  async data(params: { BudgetId?: number; WorksheetId?: number }) {
    return this.client.getHttpClient().get("/Budgets.Data", params);
  }

  /** GET /Budgets.Worksheets — worksheets for a given budget. */
  async worksheets(params: { BudgetId: number; Page: number }) {
    return this.client.getHttpClient().get("/Budgets.Worksheets", params);
  }

  /** GET /Budgets.WorksheetLines — line items for a budget/worksheet. */
  async worksheetLines(params: {
    BudgetId?: number;
    WorksheetId?: number;
    Page: number;
  }) {
    return this.client.getHttpClient().get("/Budgets.WorksheetLines", params);
  }

  /** GET /Budgets.Spws — Static Period Worksheets for a budget. */
  async spws(params: { BudgetId: number; Page: number }) {
    return this.client.getHttpClient().get("/Budgets.Spws", params);
  }

  /** GET /Budgets.SpwLines — line items for a budget/SPW. */
  async spwLines(params: {
    BudgetId?: number;
    SpwId?: number;
    Page: number;
  }) {
    return this.client.getHttpClient().get("/Budgets.SpwLines", params);
  }
}
