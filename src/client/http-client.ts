/**
 * HttpClient — Generic HTTP client for the Martus API.
 *
 * Martus auth is a static API token in the `Token` header. No refresh, no
 * bearer-token exchange — the token is the credential. Ported from the
 * cpp-espace-mcp HttpClient and simplified accordingly.
 */

export type QueryParams = Record<
  string,
  string | number | boolean | undefined | null
>;

export class HttpClient {
  private baseUrl: string;
  private token: string;
  private tenantLabel: string;

  constructor(baseUrl: string, token: string, tenantLabel: string) {
    this.baseUrl = baseUrl.replace(/\/$/, "");
    this.token = token;
    this.tenantLabel = tenantLabel;
  }

  async get<T = unknown>(
    endpoint: string,
    queryParams?: QueryParams
  ): Promise<T> {
    const url = this.buildUrl(endpoint, queryParams);
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Token: this.token,
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      const body = await response.text().catch(() => "");
      throw new Error(
        `[${this.tenantLabel}] GET ${endpoint} failed: ${response.status} ${response.statusText}${
          body ? ` — ${body.slice(0, 500)}` : ""
        }`
      );
    }

    return (await response.json()) as T;
  }

  public buildUrl(endpoint: string, queryParams?: QueryParams): string {
    const path = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
    const url = `${this.baseUrl}${path}`;
    if (!queryParams) return url;

    const queryString = this.buildQueryString(queryParams);
    return queryString ? `${url}?${queryString}` : url;
  }

  private buildQueryString(params: QueryParams): string {
    return Object.entries(params)
      .filter(([, value]) => value !== undefined && value !== null)
      .map(([key, value]) => `${key}=${encodeURIComponent(String(value))}`)
      .join("&");
  }
}
