/**
 * Fetch adapter implementation
 */

import type {
  AdapterConfig,
  AdapterRequest,
  AdapterResponse,
  HttpAdapter,
} from "./base";
import { createTimeoutController, getContentType } from "../utils";

/**
 * Fetch-based HTTP adapter
 */
export class FetchAdapter implements HttpAdapter {
  private config: AdapterConfig;

  constructor(config: AdapterConfig = {}) {
    this.config = config;
  }

  configure(config: Partial<AdapterConfig>): void {
    this.config = { ...this.config, ...config };
  }

  async request<T = any>(request: AdapterRequest): Promise<AdapterResponse<T>> {
    const { controller, cleanup } = createTimeoutController(
      request.timeout ?? this.config.timeout ?? 0,
      request.signal
    );

    try {
      // Execute fetch request
      const response = await fetch(request.url, {
        method: request.method.toUpperCase(),
        headers: request.headers,
        body: request.body,
        credentials: request.credentials ?? this.config.credentials,
        signal: controller.signal,
      });

      // Parse response data
      const data = await this.parseResponse<T>(response);

      // Convert headers to plain object
      const headers: Record<string, string> = {};
      response.headers.forEach((value, key) => {
        headers[key] = value;
      });

      return {
        data,
        status: response.status,
        headers,
        raw: response,
      };
    } catch (error) {
      // Handle timeout
      if (error instanceof Error && error.name === "AbortError") {
        throw new Error(
          `Request timed out after ${
            request.timeout ?? this.config.timeout ?? 0
          }ms`
        );
      }
      throw error;
    } finally {
      cleanup();
    }
  }

  /**
   * Parse response based on content type
   */
  private async parseResponse<T>(response: Response): Promise<T> {
    // Handle 204 No Content
    if (response.status === 204) {
      return {} as T;
    }

    // Check content type
    const contentType = getContentType(response.headers);

    if (contentType?.includes("application/json")) {
      return response.json();
    }

    if (contentType?.includes("text/")) {
      return response.text() as Promise<T>;
    }

    if (contentType?.includes("application/octet-stream")) {
      return response.blob() as Promise<T>;
    }

    // Default to JSON
    try {
      return await response.json();
    } catch {
      return {} as T;
    }
  }
}

/**
 * Factory function to create fetch adapter
 */
export function createFetchAdapter(config?: AdapterConfig): HttpAdapter {
  return new FetchAdapter(config);
}
