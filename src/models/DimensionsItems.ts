// GET /Dimensions.Items

export interface DimensionsItemsParams {
  /** DimensionId */
  DimensionId: number;
  /** <p>Which page of records to return (1000 per page)</p>
 */
  Page: number;
}

export interface DimensionsItemsItem {
  /** The ID of the dimension. */
  Id?: number;
  /** The unique identifier of the dimension value. */
  DimensionId?: number;
  /** The name of the dimension value. */
  Name?: string;
  /** The number (identifier) of the dimension value. May be blank. */
  Num?: string;
  /** The external ID for the dimension value (based on the accounting system integration). */
  ExternalId?: string;
  /** The ID of the parent dimension value. */
  ParentId?: number | null;
  /** The name of the parent dimension value. */
  ParentName?: string;
  /** Set to true if this dimension value is considered "excluded".  */
  Exclude?: boolean;
  /** Set to true if this dimension value is inactive. */
  Inactive?: boolean;
}

export interface DimensionsItemsResponse {
  TotalItems?: number;
  CurrentPage?: number;
  PageSize?: number;
  TotalPages?: number;
  Items?: DimensionsItemsItem[];
}
