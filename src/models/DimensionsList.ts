// GET /Dimensions.List

export interface DimensionsListParams {
  /** <p>Which page of records to return (1000 per page)</p>
 */
  Page: number;
}

export interface DimensionsListItem {
  /** The ID of the dimension. */
  Id?: number;
  /** The name of the dimension. */
  Name?: string;
  /** The entity of the dimension (i.e., Location, Class, Project, etc.). */
  Entity?: string;
  /** Sheet or Line. */
  Type?: string;
  /** Sequence number of this dimension. */
  Ordinal?: number;
  /** Set to true if the dimension is budgetable, false if non-budgetable. */
  IsBudgetable?: boolean;
}

export interface DimensionsListResponse {
  TotalItems?: number;
  CurrentPage?: number;
  PageSize?: number;
  TotalPages?: number;
  Items?: DimensionsListItem[];
}
