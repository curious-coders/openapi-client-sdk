/**
 * Utility functions for URL building and parameter handling
 */

/**
 * Check if a value is a plain object
 */
export function isPlainObject(value: unknown): value is Record<string, any> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Replace path parameters in a URL
 * Example: /users/{id}/posts/{postId} with { id: 123, postId: 456 }
 * Result: /users/123/posts/456
 */
export function replacePathParams(url: string, params?: Record<string, any>): string {
  if (!params || !isPlainObject(params)) {
    return url;
  }

  return url.replace(/\{(\w+)\}/g, (_match, key) => {
    if (params[key] === undefined) {
      throw new Error(`Missing required path parameter: ${key}`);
    }
    return encodeURIComponent(String(params[key]));
  });
}

/**
 * Build query string from object
 * Handles arrays by joining with commas
 */
export function buildQueryString(query?: Record<string, any>): string {
  if (!query || !isPlainObject(query)) {
    return '';
  }

  const params = new URLSearchParams();

  Object.entries(query).forEach(([key, value]) => {
    if (value === undefined || value === null) {
      return; // Skip undefined/null values
    }

    if (Array.isArray(value)) {
      // Join array values with commas
      params.set(key, value.map((v) => String(v)).join(','));
    } else {
      params.set(key, String(value));
    }
  });

  const queryString = params.toString();
  return queryString ? `?${queryString}` : '';
}

/**
 * Build complete URL with base, path params, and query params
 */
export function buildUrl(baseUrl: string, path: string, params?: Record<string, any>, query?: Record<string, any>): string {
  // Replace path parameters
  const pathWithParams = replacePathParams(path, params);

  // Build query string
  const queryString = buildQueryString(query);

  // Combine everything
  const url = baseUrl + pathWithParams + queryString;

  return url;
}

/**
 * Merge headers with defaults
 */
export function mergeHeaders(defaultHeaders?: Record<string, string>, requestHeaders?: Record<string, string>): Record<string, string> {
  return {
    ...defaultHeaders,
    ...requestHeaders,
  };
}

/**
 * Create timeout controller
 * Returns AbortController and cleanup function
 */
export function createTimeoutController(timeout: number, signal?: AbortSignal): { controller: AbortController; cleanup: () => void } {
  const controller = new AbortController();

  // If external signal provided, listen to it
  if (signal) {
    const abortHandler = () => controller.abort();
    signal.addEventListener('abort', abortHandler);
  }

  let timeoutId: NodeJS.Timeout | null = null;

  if (timeout > 0) {
    timeoutId = setTimeout(() => {
      controller.abort(new Error(`Request timed out after ${timeout}ms`));
    }, timeout);
  }

  const cleanup = () => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
  };

  return { controller, cleanup };
}

/**
 * Check if error is a timeout error
 */
export function isTimeoutError(error: unknown): boolean {
  return error instanceof Error && (error.name === 'AbortError' || error.message.includes('timed out'));
}

/**
 * Parse content type from headers
 */
export function getContentType(headers: Headers | Record<string, string>): string | null {
  if (headers instanceof Headers) {
    return headers.get('content-type');
  }

  // Case-insensitive lookup for plain objects
  const key = Object.keys(headers).find((k) => k.toLowerCase() === 'content-type');

  return key ? headers[key] : null;
}
