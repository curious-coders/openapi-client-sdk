/**
 * @curious-coders/openapi-client-sdk
 * Type-safe OpenAPI client generator with multiple HTTP adapter support
 */

// Main client
export { OpenAPIClient, createClient } from "./client";

// Types
export type {
  // Core types
  HttpMethod,
  MediaType,
  StatusCodes,
  ResponseForStatus,
  ResponseUnion,
  FilterPathsByMethod,
  RequestBody,
  PathParams,
  QueryParams,
  HeaderParams,
  // Client types
  ClientConfig,
  RequestConfig,
  OperationConfig,
  SmartOperationConfig,
  OperationResponse,
  TypedClient,
} from "./types";

// Adapters
export type {
  HttpAdapter,
  AdapterRequest,
  AdapterResponse,
  AdapterConfig,
} from "./adapters";
export {
  FetchAdapter,
  createFetchAdapter,
  AxiosAdapter,
  createAxiosAdapter,
} from "./adapters";

// Utilities
export {
  isPlainObject,
  replacePathParams,
  buildQueryString,
  buildUrl,
  mergeHeaders,
  createTimeoutController,
  isTimeoutError,
  getContentType,
} from "./utils";
