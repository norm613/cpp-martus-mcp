// GET /Accounts.Categories

export interface AccountsCategoriesParams {
  /** <p>Which page of records to return (1000 per page)</p>
 */
  Page: number;
}

export interface AccountsCategoriesItem {
  /** The unique identifier for this account category. */
  Id?: number;
  /** The name of the account category. */
  Name?: string;
  /** The ID of the parent for this account category. */
  ParentId?: number | null;
}

export interface AccountsCategoriesResponse {
  TotalItems?: number;
  CurrentPage?: number;
  PageSize?: number;
  TotalPages?: number;
  Items?: AccountsCategoriesItem[];
}
