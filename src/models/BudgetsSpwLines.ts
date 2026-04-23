// GET /Budgets.SpwLines

export interface BudgetsSpwLinesParams {
  /** BudgetId */
  BudgetId?: number | null;
  /** SpwId */
  SpwId?: number | null;
  /** <p>Which page of records to return (1000 per page)</p>
 */
  Page: number;
}

export interface BudgetsSpwLinesItem {
  /** The unique identifier for this budget. */
  Id?: number;
  /** The unique identifier for this SPW. */
  SpwId?: number;
  /** The name of the SPW. */
  Name?: string;
  /** The type of the SPW. Global, Worksheet, or Template. */
  Type?: string;
  /** The ID for the worksheet with which the SPW is associated, for WSPWs. */
  WorksheetId?: number | null;
  /** The ID for the relevant template, if this SPW line is based on a template. */
  SourceTemplateId?: number | null;
  /** The Reporting Group ID, if this SPW line contains values defined by a reporting group. */
  ReportingGroupId?: number | null;
  /** The formula for this line, if it is a Formula line. */
  Formula?: string;
  /** The account ID, if this line is posted to a budget line. */
  AccountId?: number | null;
  /** The ID for the value for the first line dimension, if the line is associated with a line dimension. */
  LineDim1?: number | null;
  /** The ID for the value for the second line dimension, if the line is associated with a line dimension. */
  LineDim2?: number | null;
  /** The ID for the value for the third line dimension, if the line is associated with a line dimension. */
  LineDim3?: number | null;
  /** The value for this month of the fiscal year. */
  Month1?: number;
  /** The value for this month of the fiscal year. */
  Month2?: number;
  /** The value for this month of the fiscal year. */
  Month3?: number;
  /** The value for this month of the fiscal year. */
  Month4?: number;
  /** The value for this month of the fiscal year. */
  Month5?: number;
  /** The value for this month of the fiscal year. */
  Month6?: number;
  /** The value for this month of the fiscal year. */
  Month7?: number;
  /** The value for this month of the fiscal year. */
  Month8?: number;
  /** The value for this month of the fiscal year. */
  Month9?: number;
  /** The value for this month of the fiscal year. */
  Month10?: number;
  /** The value for this month of the fiscal year. */
  Month11?: number;
  /** The value for this month of the fiscal year. */
  Month12?: number;
  /** The note associated with this month of the fiscal year. */
  Note1?: string;
  /** The note associated with this month of the fiscal year. */
  Note2?: string;
  /** The note associated with this month of the fiscal year. */
  Note3?: string;
  /** The note associated with this month of the fiscal year. */
  Note4?: string;
  /** The note associated with this month of the fiscal year. */
  Note5?: string;
  /** The note associated with this month of the fiscal year. */
  Note6?: string;
  /** The note associated with this month of the fiscal year. */
  Note7?: string;
  /** The note associated with this month of the fiscal year. */
  Note8?: string;
  /** The note associated with this month of the fiscal year. */
  Note9?: string;
  /** The note associated with this month of the fiscal year. */
  Note10?: string;
  /** The note associated with this month of the fiscal year. */
  Note11?: string;
  /** The note associated with this month of the fiscal year. */
  Note12?: string;
}

export interface BudgetsSpwLinesResponse {
  TotalItems?: number;
  CurrentPage?: number;
  PageSize?: number;
  TotalPages?: number;
  Items?: BudgetsSpwLinesItem[];
}
