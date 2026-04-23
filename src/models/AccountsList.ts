// GET /Accounts.List

export interface AccountsListParams {
  /** <p>Which page of records to return (1000 per page)</p>
 */
  Page: number;
}

export interface AccountsListItem {
  /** The unique identifier for this account. */
  Id?: number;
  /** The account number. */
  Num?: string;
  /** The account name. */
  Name?: string;
  /** The external ID for the account (based on the accounting system integration). */
  ExternalId?: string;
  /** The account type (Income, Expense, etc.) */
  AccountType?: string;
  /** COGS if this is a Cost of Goods Sold account, blank if not. */
  AccountSubType?: string;
  /** The name of the account category. */
  AccountCategory?: string;
  /** Set to true if this account is inactive. */
  Inactive?: boolean;
  /** Set to true if this account is considered "restricted". */
  Restricted?: boolean;
  /** Set to true if this account is considered "excluded". */
  Exclude?: boolean;
  /** Set to true if this account is considered a donation account. */
  Donation?: boolean;
  /** Set to true if drilldown is limited for this account. */
  LimitDrilldown?: boolean;
  /** Set to true if the budget upload to Sage Intacct should reverse the sign on the amount before upload. */
  InvertValues?: boolean;
  /** The ID of the account category to which this account is assigned. */
  CategoryId?: number | null;
  /** The ID of the dimension to which this account is assigned (QB, FinEdgeNxt and File-based integrations). */
  AssociatedDimensionId?: number | null;
}

export interface AccountsListResponse {
  TotalItems?: number;
  CurrentPage?: number;
  PageSize?: number;
  TotalPages?: number;
  Items?: AccountsListItem[];
}
