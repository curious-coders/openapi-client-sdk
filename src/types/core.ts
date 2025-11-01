/**
 * Core type utilities for extracting types from OpenAPI-generated schemas
 * These types work with output from openapi-typescript
 */

/**
 * HTTP methods supported by the client
 */
export type HttpMethod = 'get' | 'post' | 'patch' | 'put' | 'delete';

/**
 * Media types - extensible for future support
 */
export type MediaType = 'application/json' | 'multipart/form-data' | 'application/x-www-form-urlencoded';

/**
 * Extract all possible status codes for a given path and method
 */
export type StatusCodes<Paths extends Record<string, any>, Path extends keyof Paths, Method extends keyof Paths[Path]> = keyof Paths[Path][Method]['responses'];

/**
 * Extract response type for a specific status code
 * Adds status code to the response for discrimination
 */
export type ResponseForStatus<Paths extends Record<string, any>, Path extends keyof Paths, Method extends keyof Paths[Path], Status extends StatusCodes<Paths, Path, Method>, Media extends MediaType = 'application/json'> = Paths[Path][Method]['responses'][Status] extends {
  content: { [K in Media]: infer R };
}
  ? R extends object
    ? R & { status: Status }
    : { status: Status }
  : { status: Status };

/**
 * Create a discriminated union of all possible responses
 * This allows TypeScript to narrow types based on status code
 */
export type ResponseUnion<Paths extends Record<string, any>, Path extends keyof Paths, Method extends keyof Paths[Path], Media extends MediaType = 'application/json'> = {
  [Status in StatusCodes<Paths, Path, Method>]: ResponseForStatus<Paths, Path, Method, Status, Media>;
}[StatusCodes<Paths, Path, Method>];

/**
 * Filter paths that support a specific HTTP method
 */
export type FilterPathsByMethod<Paths extends Record<string, any>, Method extends HttpMethod> = {
  [Path in keyof Paths]: Paths[Path][Method] extends never | undefined ? never : Path;
}[keyof Paths];

/**
 * Extract request body type for a given path and method
 */
export type RequestBody<Paths extends Record<string, any>, Path extends keyof Paths, Method extends keyof Paths[Path], Media extends MediaType = 'application/json'> = Paths[Path][Method] extends {
  requestBody?: { content?: { [K in Media]?: infer T } };
}
  ? T
  : never;

/**
 * Extract path parameters type
 */
export type PathParams<Paths extends Record<string, any>, Path extends keyof Paths, Method extends keyof Paths[Path]> = Paths[Path][Method] extends { parameters: { path: infer P } } ? P : never;

/**
 * Extract query parameters type
 */
export type QueryParams<Paths extends Record<string, any>, Path extends keyof Paths, Method extends keyof Paths[Path]> = Paths[Path][Method] extends { parameters: { query: infer Q } } ? Q : never;

/**
 * Extract header parameters type
 */
export type HeaderParams<Paths extends Record<string, any>, Path extends keyof Paths, Method extends keyof Paths[Path]> = Paths[Path][Method] extends { parameters: { header: infer H } } ? H : never;

/**
 * Check if a type is 'never' or undefined
 */
export type IsNeverOrUndefined<T> = [T] extends [never] ? true : [T] extends [undefined] ? true : false;

/**
 * Make a property required only if it's not never/undefined
 */
export type RequiredIfNotNever<T, K extends keyof T> = IsNeverOrUndefined<T[K]> extends true ? Partial<Pick<T, K>> : Required<Pick<T, K>>;

/**
 * Utility type to check if an object has any required properties
 */
export type HasRequiredKeys<T> = keyof T extends never ? false : true;
