/**
 * Type utilities and client types
 */

// Core type utilities
export type {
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
  IsNeverOrUndefined,
  RequiredIfNotNever,
  HasRequiredKeys,
} from "./core";

// Client configuration types
export type {
  ClientConfig,
  RequestConfig,
  OperationConfig,
  SmartOperationConfig,
  OperationResponse,
  TypedClient,
} from "./client";
