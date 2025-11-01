/**
 * Base adapter interface that all HTTP adapters must implement
 */

import type { HttpMethod } from "../types";

/**
 * Standard request configuration that adapters receive
 */
export interface AdapterRequest {
  /** HTTP method */
  method: HttpMethod;
  /** Complete URL with query params */
  url: string;
  /** Request headers */
  headers: Record<string, string>;
  /** Request body (already serialized if needed) */
  body?: any;
  /** Timeout in milliseconds */
  timeout?: number;
  /** Abort signal */
  signal?: AbortSignal;
  /** Credentials mode (for fetch) */
  credentials?: RequestCredentials;
}

/**
 * Standard response that adapters return
 */
export interface AdapterResponse<T = any> {
  /** Response data */
  data: T;
  /** HTTP status code */
  status: number;
  /** Response headers */
  headers: Record<string, string>;
  /** Original response object (adapter-specific) */
  raw?: any;
}

/**
 * Configuration for adapter
 */
export interface AdapterConfig {
  /** Base URL */
  baseUrl?: string;
  /** Default headers */
  headers?: Record<string, string>;
  /** Default timeout */
  timeout?: number;
  /** Default credentials */
  credentials?: RequestCredentials;
}

/**
 * Base adapter interface
 */
export interface HttpAdapter {
  /**
   * Execute HTTP request
   */
  request<T = any>(config: AdapterRequest): Promise<AdapterResponse<T>>;

  /**
   * Optional: Update adapter configuration
   */
  configure?(config: Partial<AdapterConfig>): void;
}

/**
 * Factory function type for creating adapters
 */
export type AdapterFactory = (config?: AdapterConfig) => HttpAdapter;
