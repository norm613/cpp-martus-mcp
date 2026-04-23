// GET /Budgets.Spws

export interface BudgetsSpwsParams {
  /** BudgetId */
  BudgetId: number;
  /** <p>Which page of records to return (1000 per page)</p>
 */
  Page: number;
}

export interface BudgetsSpwsItem {
  /** The unique identifier for this SPW. */
  Id?: number;
  /** The unique identifier for this budget. */
  BudgetId?: number;
  /** The name of the SPW. */
  Name?: string;
  /** The type of the SPW. Global, Worksheet, or Template. */
  Type?: string;
  /** The template code, if this is a template SPW (SPWT). */
  Code?: string;
  /** The ID for the worksheet with which the SPW is associated, for WSPWs. */
  WorksheetId?: number | null;
}

export interface BudgetsSpwsResponse {
  TotalItems?: number;
  CurrentPage?: number;
  PageSize?: number;
  TotalPages?: number;
  Items?: BudgetsSpwsItem[];
}
