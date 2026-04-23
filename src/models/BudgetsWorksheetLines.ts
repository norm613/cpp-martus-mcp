// GET /Budgets.WorksheetLines

export interface BudgetsWorksheetLinesParams {
  /** BudgetId */
  BudgetId?: number | null;
  /** WorksheetId */
  WorksheetId?: number | null;
  /** <p>Which page of records to return (1000 per page)</p>
 */
  Page: number;
}

export interface BudgetsWorksheetLinesItem {
  /** The unique identifier for this budget. */
  Id?: number;
  /** The unique identifier for this budget worksheet. */
  WorksheetId?: number;
  /** The account ID for this worksheet line. */
  AccountId?: number;
  /** The ID for the value for the first line dimension, if the line is associated with a line dimension. */
  LineDim1?: number | null;
  /** The ID for the value for the first line dimension, if the line is associated with a line dimension. */
  LineDim2?: number | null;
  /** The ID for the value for the first line dimension, if the line is associated with a line dimension. */
  LineDim3?: number | null;
  /** Month - The month in the fiscal year.
Value - The budget amount. Revenue and expense values are positive. Contra revenue and expense are negative.
Note - The note for this budget month. */
  Datas?: { Month?: string; Value?: number; Note?: string }[];
}

export interface BudgetsWorksheetLinesResponse {
  TotalItems?: number;
  CurrentPage?: number;
  PageSize?: number;
  TotalPages?: number;
  Items?: BudgetsWorksheetLinesItem[];
}
