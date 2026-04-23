// GET /Budgets.Worksheets

export interface BudgetsWorksheetsParams {
  /** BudgetId */
  BudgetId: number;
  /** <p>Which page of records to return (1000 per page)</p>
 */
  Page: number;
}

export interface BudgetsWorksheetsItem {
  /** The unique identifier for this budget. */
  Id?: number;
  /** The unique identifier for this budget. */
  BudgetId?: number;
  /** The ID for the first sheet dimension value for this budget. */
  SheetDim1?: number | null;
  /** The ID for the second sheet dimension value for this budget. */
  SheetDim2?: number | null;
  /** The ID for the third sheet dimension value for this budget. */
  SheetDim3?: number | null;
  /** The ID for the fourth sheet dimension value for this budget. */
  SheetDim4?: number | null;
  /** The ID for the fifth sheet dimension value for this budget. */
  SheetDim5?: number | null;
  /** The target value for this worksheet. */
  GainLossTarget?: number | null;
}

export interface BudgetsWorksheetsResponse {
  TotalItems?: number;
  CurrentPage?: number;
  PageSize?: number;
  TotalPages?: number;
  Items?: BudgetsWorksheetsItem[];
}
