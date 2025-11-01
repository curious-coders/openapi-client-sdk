/**
 * Main OpenAPI client implementation
 */

import type { HttpAdapter } from './adapters';
import { createAxiosAdapter, createFetchAdapter } from './adapters';
import type { ClientConfig, OperationResponse, SmartOperationConfig, TypedClient } from './types';
import { buildUrl, mergeHeaders } from './utils';

/**
 * Type-safe OpenAPI client
 */
export class OpenAPIClient<Paths extends Record<string, any>> implements TypedClient<Paths> {
  private adapter: HttpAdapter;
  private config: Required<Omit<ClientConfig, 'adapter'>>;

  constructor(config: ClientConfig) {
    // Set defaults
    this.config = {
      baseUrl: config.baseUrl,
      credentials: config.credentials ?? 'same-origin',
      timeout: config.timeout ?? 0,
      headers: config.headers ?? {},
    };

    // Create adapter
    const adapterType = config.adapter ?? 'fetch';
    this.adapter = this.createAdapter(adapterType);
  }

  /**
   * Create HTTP adapter based on type
   */
  private createAdapter(type: 'fetch' | 'axios'): HttpAdapter {
    const adapterConfig = {
      baseUrl: this.config.baseUrl,
      headers: this.config.headers,
      timeout: this.config.timeout,
      credentials: this.config.credentials,
    };

    if (type === 'fetch') return createFetchAdapter(adapterConfig);
    if (type === 'axios') return createAxiosAdapter(adapterConfig);
    throw new Error(`Unknown adapter type: ${type}`);
  }

  /**
   * Execute HTTP request
   */
  private async request<Path extends keyof Paths, Method extends keyof Paths[Path]>(method: 'get' | 'post' | 'patch' | 'put' | 'delete', path: Path, config: SmartOperationConfig<Paths, Path, Method>): Promise<OperationResponse<Paths, Path, Method>> {
    // Build complete URL
    const url = buildUrl(this.config.baseUrl, path as string, (config as any).params, (config as any).query);

    // Merge headers
    const headers = mergeHeaders(this.config.headers, config.headers);

    // Add content-type for requests with body
    if ((config as any).body && !headers['Content-Type'] && !headers['content-type']) headers['Content-Type'] = 'application/json';

    // Serialize body if needed
    let body: any = (config as any).body;
    if (body && typeof body === 'object' && headers['Content-Type']?.includes('application/json')) body = JSON.stringify(body);

    // Execute request
    const response = await this.adapter.request({
      method,
      url,
      headers,
      body,
      timeout: config.timeout ?? this.config.timeout,
      signal: config.signal,
      credentials: config.credentials ?? this.config.credentials,
    });

    // Return response with status for discrimination
    return { ...response.data, status: response.status } as OperationResponse<Paths, Path, Method>;
  }

  /**
   * GET request
   */
  public async get<Path extends keyof Paths>(path: Path, config: SmartOperationConfig<Paths, Path, 'get'>): Promise<OperationResponse<Paths, Path, 'get'>> {
    return this.request('get', path, config);
  }

  /**
   * POST request
   */
  public async post<Path extends keyof Paths>(path: Path, config: SmartOperationConfig<Paths, Path, 'post'>): Promise<OperationResponse<Paths, Path, 'post'>> {
    return this.request('post', path, config);
  }

  /**
   * PATCH request
   */
  public async patch<Path extends keyof Paths>(path: Path, config: SmartOperationConfig<Paths, Path, 'patch'>): Promise<OperationResponse<Paths, Path, 'patch'>> {
    return this.request('patch', path, config);
  }

  /**
   * PUT request
   */
  public async put<Path extends keyof Paths>(path: Path, config: SmartOperationConfig<Paths, Path, 'put'>): Promise<OperationResponse<Paths, Path, 'put'>> {
    return this.request('put', path, config);
  }

  /**
   * DELETE request
   */
  public async delete<Path extends keyof Paths>(path: Path, config: SmartOperationConfig<Paths, Path, 'delete'>): Promise<OperationResponse<Paths, Path, 'delete'>> {
    return this.request('delete', path, config);
  }
}

/**
 * Factory function to create a type-safe OpenAPI client
 */
export function createClient<Paths extends Record<string, any>>(config: ClientConfig): TypedClient<Paths> {
  return new OpenAPIClient<Paths>(config);
}
