// GET /Accounts.ReportingGroups

export interface AccountsReportingGroupsParams {
  /** <p>Which page of records to return (1000 per page)</p>
 */
  Page: number;
}

export interface AccountsReportingGroupsItem {
  /** The unique identifier for this reporting group. */
  Id?: number;
  /** The name of this reporting group. */
  Name?: string;
  /** Set to true if the reporting group contains statistics accounts and false if not. A reporting group may contain statistics accounts OR income/expense accounts, but not both. */
  IsStats?: boolean;
}

export interface AccountsReportingGroupsResponse {
  TotalItems?: number;
  CurrentPage?: number;
  PageSize?: number;
  TotalPages?: number;
  Items?: AccountsReportingGroupsItem[];
}
