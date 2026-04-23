/**
 * AccountsService — /Accounts.* endpoints.
 *
 * All endpoints are paginated with a required `Page` parameter (1000 items per
 * page). The service methods take the exact shape of the query params; the MCP
 * tool layer is responsible for paging through if the caller wants "all".
 */

import { MartusClient } from "../client/martus-client.js";

export class AccountsService {
  constructor(private client: MartusClient) {}

  /** GET /Accounts.List — paged list of general ledger accounts. */
  async list(params: { Page: number }) {
    return this.client.getHttpClient().get("/Accounts.List", params);
  }

  /** GET /Accounts.Categories — paged list of account categories. */
  async categories(params: { Page: number }) {
    return this.client.getHttpClient().get("/Accounts.Categories", params);
  }

  /** GET /Accounts.ReportingGroups — paged list of reporting groups. */
  async reportingGroups(params: { Page: number }) {
    return this.client.getHttpClient().get("/Accounts.ReportingGroups", params);
  }
}
