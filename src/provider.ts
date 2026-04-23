/**
 * MartusProvider — Singleton provider composing the client + services.
 * Same pattern as MPNext's MinistryPlatformProvider and the eSpaceProvider.
 */

import { MartusClient } from "./client/martus-client.js";
import {
  AccountsService,
  BudgetsService,
  DimensionsService,
} from "./services/index.js";

export class MartusProvider {
  private static instance: MartusProvider;

  public accounts: AccountsService;
  public budgets: BudgetsService;
  public dimensions: DimensionsService;

  private constructor(baseUrl: string, apiToken: string, tenantLabel: string) {
    const client = new MartusClient(baseUrl, apiToken, tenantLabel);
    this.accounts = new AccountsService(client);
    this.budgets = new BudgetsService(client);
    this.dimensions = new DimensionsService(client);
  }

  public static getInstance(
    baseUrl?: string,
    apiToken?: string,
    tenantLabel?: string
  ): MartusProvider {
    if (!this.instance) {
      if (!baseUrl || !apiToken) {
        throw new Error(
          "MartusProvider requires baseUrl and apiToken on first initialization"
        );
      }
      this.instance = new MartusProvider(
        baseUrl,
        apiToken,
        tenantLabel || "martus"
      );
    }
    return this.instance;
  }
}
