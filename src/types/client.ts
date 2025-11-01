/**
 * Client configuration and request types
 */

import type { FilterPathsByMethod, PathParams, QueryParams, RequestBody, ResponseUnion } from './core';

/**
 * Base client configuration
 */
export interface ClientConfig {
  /** Base URL for all requests */
  baseUrl: string;
  /** Default credentials mode for fetch */
  credentials?: RequestCredentials;
  /** Default timeout in milliseconds (0 = no timeout) */
  timeout?: number;
  /** Default headers for all requests */
  headers?: Record<string, string>;
  /** HTTP adapter to use */
  adapter?: 'fetch' | 'axios';
}

/**
 * Request configuration for a specific operation
 */
export interface RequestConfig<Paths extends Record<string, any> = any, Path extends keyof Paths = any, Method extends keyof Paths[Path] = any> {
  /** Path parameters (e.g., /users/{id}) */
  params?: PathParams<Paths, Path, Method>;
  /** Query parameters (e.g., ?page=1&limit=10) */
  query?: QueryParams<Paths, Path, Method>;
  /** Request body */
  body?: RequestBody<Paths, Path, Method>;
  /** Request headers */
  headers?: Record<string, string>;
  /** Override timeout for this request */
  timeout?: number;
  /** Override credentials for this request */
  credentials?: RequestCredentials;
  /** Abort signal for cancellation */
  signal?: AbortSignal;
}

/**
 * Build the config type based on what's required
 * This makes params/query/body required only if they exist in the schema
 */
export type OperationConfig<Paths extends Record<string, any>, Path extends keyof Paths, Method extends keyof Paths[Path]> = {
  params?: PathParams<Paths, Path, Method>;
  query?: QueryParams<Paths, Path, Method>;
  body?: RequestBody<Paths, Path, Method>;
  headers?: Record<string, string>;
  timeout?: number;
  credentials?: RequestCredentials;
  signal?: AbortSignal;
};

/**
 * Smart config that requires properties only when needed
 */
export type SmartOperationConfig<Paths extends Record<string, any>, Path extends keyof Paths, Method extends keyof Paths[Path]> = PathParams<Paths, Path, Method> extends never
  ? QueryParams<Paths, Path, Method> extends never
    ? RequestBody<Paths, Path, Method> extends never
      ? Partial<OperationConfig<Paths, Path, Method>> // Nothing required
      : Omit<OperationConfig<Paths, Path, Method>, 'params' | 'query'> & {
          body: RequestBody<Paths, Path, Method>;
        } // Only body required
    : RequestBody<Paths, Path, Method> extends never
    ? Omit<OperationConfig<Paths, Path, Method>, 'params' | 'body'> & {
        query: QueryParams<Paths, Path, Method>;
      } // Only query required
    : Omit<OperationConfig<Paths, Path, Method>, 'params'> & {
        query: QueryParams<Paths, Path, Method>;
        body: RequestBody<Paths, Path, Method>;
      } // Query and body required
  : QueryParams<Paths, Path, Method> extends never
  ? RequestBody<Paths, Path, Method> extends never
    ? Omit<OperationConfig<Paths, Path, Method>, 'query' | 'body'> & {
        params: PathParams<Paths, Path, Method>;
      } // Only params required
    : Omit<OperationConfig<Paths, Path, Method>, 'query'> & {
        params: PathParams<Paths, Path, Method>;
        body: RequestBody<Paths, Path, Method>;
      } // Params and body required
  : RequestBody<Paths, Path, Method> extends never
  ? Omit<OperationConfig<Paths, Path, Method>, 'body'> & {
      params: PathParams<Paths, Path, Method>;
      query: QueryParams<Paths, Path, Method>;
    } // Params and query required
  : {
      params: PathParams<Paths, Path, Method>;
      query: QueryParams<Paths, Path, Method>;
      body: RequestBody<Paths, Path, Method>;
      headers?: Record<string, string>;
      timeout?: number;
      credentials?: RequestCredentials;
      signal?: AbortSignal;
    }; // All required

/**
 * Response type for an operation
 */
export type OperationResponse<Paths extends Record<string, any>, Path extends keyof Paths, Method extends keyof Paths[Path]> = ResponseUnion<Paths, Path, Method>;

/**
 * Type-safe client interface
 */
export interface TypedClient<Paths extends Record<string, any>> {
  get<Path extends FilterPathsByMethod<Paths, 'get'>>(path: Path, config: SmartOperationConfig<Paths, Path, 'get'>): Promise<OperationResponse<Paths, Path, 'get'>>;

  post<Path extends FilterPathsByMethod<Paths, 'post'>>(path: Path, config: SmartOperationConfig<Paths, Path, 'post'>): Promise<OperationResponse<Paths, Path, 'post'>>;

  patch<Path extends FilterPathsByMethod<Paths, 'patch'>>(path: Path, config: SmartOperationConfig<Paths, Path, 'patch'>): Promise<OperationResponse<Paths, Path, 'patch'>>;

  put<Path extends FilterPathsByMethod<Paths, 'put'>>(path: Path, config: SmartOperationConfig<Paths, Path, 'put'>): Promise<OperationResponse<Paths, Path, 'put'>>;

  delete<Path extends FilterPathsByMethod<Paths, 'delete'>>(path: Path, config: SmartOperationConfig<Paths, Path, 'delete'>): Promise<OperationResponse<Paths, Path, 'delete'>>;
}
