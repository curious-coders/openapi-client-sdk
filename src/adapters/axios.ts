/**
 * Axios adapter implementation
 * Note: axios is a peer dependency, users must install it separately
 */

import type {
  AdapterConfig,
  AdapterRequest,
  AdapterResponse,
  HttpAdapter,
} from "./base";

/**
 * Axios-based HTTP adapter
 */
export class AxiosAdapter implements HttpAdapter {
  private config: AdapterConfig;
  private axios: any; // Type as any to avoid hard dependency

  constructor(config: AdapterConfig = {}) {
    this.config = config;

    // Dynamically import axios
    try {
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      this.axios = require("axios");
    } catch (error) {
      throw new Error(
        "axios is not installed. Please install it with: pnpm add axios"
      );
    }
  }

  configure(config: Partial<AdapterConfig>): void {
    this.config = { ...this.config, ...config };
  }

  async request<T = any>(request: AdapterRequest): Promise<AdapterResponse<T>> {
    try {
      const response = await this.axios({
        method: request.method,
        url: request.url,
        headers: request.headers,
        data: request.body,
        timeout: request.timeout ?? this.config.timeout,
        signal: request.signal,
        withCredentials: request.credentials === "include",
        // Axios automatically handles JSON parsing
        responseType: "json",
      });

      return {
        data: response.data,
        status: response.status,
        headers: response.headers,
        raw: response,
      };
    } catch (error: any) {
      // Handle axios errors
      if (error.response) {
        // Server responded with error status
        return {
          data: error.response.data,
          status: error.response.status,
          headers: error.response.headers,
          raw: error.response,
        };
      }

      if (error.code === "ECONNABORTED") {
        throw new Error(
          `Request timed out after ${
            request.timeout ?? this.config.timeout ?? 0
          }ms`
        );
      }

      throw error;
    }
  }
}

/**
 * Factory function to create axios adapter
 */
export function createAxiosAdapter(config?: AdapterConfig): HttpAdapter {
  return new AxiosAdapter(config);
}
