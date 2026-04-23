/**
 * DimensionsService — /Dimensions.* endpoints.
 *
 * Dimensions are Martus's mechanism for slicing budget data beyond the
 * chart-of-accounts axis (e.g., site, department, fund). Items are the values
 * within a dimension (e.g., "Ewing", "Clearwater", "Deloit" for a Site
 * dimension).
 */

import { MartusClient } from "../client/martus-client.js";

export class DimensionsService {
  constructor(private client: MartusClient) {}

  /** GET /Dimensions.List — paged list of dimensions defined in the tenant. */
  async list(params: { Page: number }) {
    return this.client.getHttpClient().get("/Dimensions.List", params);
  }

  /** GET /Dimensions.Items — values for a single dimension. */
  async items(params: { DimensionId: number; Page: number }) {
    return this.client.getHttpClient().get("/Dimensions.Items", params);
  }
}
