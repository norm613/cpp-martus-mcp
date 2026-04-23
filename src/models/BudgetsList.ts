// GET /Budgets.List

export interface BudgetsListParams {
  /** <p>Only return budgets for this fiscal year</p>
 */
  Year?: number | null;
  /** <p>Which page of records to return (1000 per page)</p>
 */
  Page: number;
}

export interface BudgetsListItem {
  /** The unique identifier for this budget. */
  Id?: number;
  /** The fiscal year for this budget. */
  Year?: number;
  /** The name of the budget. */
  Name?: string;
  /** Set to true if this budget contains actuals for this fiscal year. */
  Actuals?: boolean;
  /** Set to true if this budget is the default Planner budget for this fiscal year. */
  PlannerDefault?: boolean;
  /** Set to true if this budget is the default Dashboard budget for this fiscal year. */
  DashboardDefault?: boolean;
}

export interface BudgetsListResponse {
  TotalItems?: number;
  CurrentPage?: number;
  PageSize?: number;
  TotalPages?: number;
  Items?: BudgetsListItem[];
}
