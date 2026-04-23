/**
 * MartusClient — Thin wrapper around the HttpClient.
 *
 * The Martus API uses static tokens (no refresh cycle), so this class is less
 * substantial than its cpp-espace-mcp counterpart. It exists mostly as a
 * symmetric seam so services look like the eSpace services and so future work
 * (token rotation, rate-limit retry, response validation) has an obvious home.
 */

import { HttpClient } from "./http-client.js";

export class MartusClient {
  private httpClient: HttpClient;

  constructor(baseUrl: string, apiToken: string, tenantLabel: string) {
    this.httpClient = new HttpClient(baseUrl, apiToken, tenantLabel);
  }

  public getHttpClient(): HttpClient {
    return this.httpClient;
  }
}
