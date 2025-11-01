# Quick Reference

## Installation

```bash
pnpm add @curious-coders/openapi-client-sdk openapi-typescript
```

## Generate Types

```bash
npx openapi-typescript https://api.example.com/openapi.json -o ./api-schema.d.ts
```

## Basic Setup

```typescript
import { createClient } from "@curious-coders/openapi-client-sdk";
import type { paths } from "./api-schema";

const client = createClient<paths>({
  baseUrl: "https://api.example.com",
  adapter: "fetch",
  timeout: 6000,
});
```

## Request Methods

```typescript
// GET
await client.get("/path", { params, query, headers, timeout, signal });

// POST
await client.post("/path", { params, query, body, headers, timeout, signal });

// PATCH
await client.patch("/path", { params, query, body, headers, timeout, signal });

// PUT
await client.put("/path", { params, query, body, headers, timeout, signal });

// DELETE
await client.delete("/path", { params, query, headers, timeout, signal });
```

## Common Patterns

### Path Parameters

```typescript
await client.get("/users/{id}", {
  params: { id: 123 },
});
```

### Query Parameters

```typescript
await client.get("/users", {
  query: { page: 1, limit: 10, search: "john" },
});
```

### Request Body

```typescript
await client.post("/posts", {
  body: { title: "Hello", content: "World" },
});
```

### Custom Headers

```typescript
await client.get("/protected", {
  headers: { Authorization: "Bearer token" },
});
```

### Request Timeout

```typescript
await client.post("/slow", {
  body: {},
  timeout: 30000, // 30 seconds
});
```

### Request Cancellation

```typescript
const controller = new AbortController();
setTimeout(() => controller.abort(), 5000);

await client.get("/endpoint", {
  signal: controller.signal,
});
```

## Status Code Discrimination

```typescript
const response = await client.get("/users/{id}", {
  params: { id: 123 },
});

if (response.status === 200) {
  // response.data available
} else if (response.status === 404) {
  // response.message available
}
```

## Organized Services

```typescript
// api/users.ts
export const usersApi = {
  getById: (id: number) => client.get("/users/{id}", { params: { id } }),

  list: (page = 1) => client.get("/users", { query: { page } }),

  create: (data: UserInput) => client.post("/users", { body: data }),

  update: (id: number, data: Partial<UserInput>) =>
    client.patch("/users/{id}", { params: { id }, body: data }),

  delete: (id: number) => client.delete("/users/{id}", { params: { id } }),
};
```

## Error Handling

```typescript
import { isTimeoutError } from "@curious-coders/openapi-client-sdk";

try {
  const response = await client.get("/endpoint", {});

  if (response.status >= 400) {
    // Handle API errors
  }
} catch (error) {
  if (isTimeoutError(error)) {
    // Handle timeout
  } else {
    // Handle network errors
  }
}
```

## Configuration Options

```typescript
interface ClientConfig {
  baseUrl: string; // Required
  adapter?: "fetch" | "axios"; // Default: 'fetch'
  credentials?: RequestCredentials; // Default: 'same-origin'
  timeout?: number; // Default: 0 (no timeout)
  headers?: Record<string, string>; // Default: {}
}
```

## Type Utilities

```typescript
import type {
  FilterPathsByMethod,
  RequestBody,
  PathParams,
  QueryParams,
  ResponseUnion,
} from "@curious-coders/openapi-client-sdk";

// Get all POST endpoints
type PostPaths = FilterPathsByMethod<paths, "post">;

// Get request body type
type SignupBody = RequestBody<paths, "/auth/signup", "post">;

// Get path params type
type UserParams = PathParams<paths, "/users/{id}", "get">;

// Get query params type
type UserQuery = QueryParams<paths, "/users", "get">;

// Get all possible responses
type UserResponse = ResponseUnion<paths, "/users/{id}", "get">;
```

## Adapters

### Fetch (Default)

```typescript
const client = createClient<paths>({
  baseUrl: "https://api.example.com",
  adapter: "fetch", // or omit
});
```

### Axios

```bash
pnpm add axios
```

```typescript
const client = createClient<paths>({
  baseUrl: "https://api.example.com",
  adapter: "axios",
});
```

## Tips

- ✅ Always specify generic `<paths>` type
- ✅ Use status code discrimination for type narrowing
- ✅ Organize related endpoints into service modules
- ✅ Set reasonable timeouts
- ✅ Use AbortController for cancellable requests
- ✅ Handle both API errors (4xx, 5xx) and network errors
- ✅ Provide default headers in client config
- ⚠️ Path/query/body are required when defined in OpenAPI spec
- ⚠️ Install axios separately if using axios adapter

## Links

- [Full Documentation](https://github.com/curious-coders/openapi-client-sdk#readme)
- [Examples](https://github.com/curious-coders/openapi-client-sdk/tree/main/examples)
- [Issue Tracker](https://github.com/curious-coders/openapi-client-sdk/issues)
