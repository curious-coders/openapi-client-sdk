# @curious-coders/openapi-client-sdk

Type-safe OpenAPI/Swagger client with support for multiple HTTP adapters (fetch, axios). Zero runtime overhead, full TypeScript inference.

## Features

✨ **Fully Type-Safe** - Complete type inference for paths, methods, params, query, body, and responses  
🎯 **Status Code Discrimination** - Type narrowing based on HTTP status codes  
🔌 **Multiple Adapters** - Support for fetch (built-in) and axios  
📦 **Zero Dependencies** - Core library has no runtime dependencies  
🚀 **Plug & Play** - Works directly with `openapi-typescript` generated types  
⚡ **Modern** - Built with TypeScript 5.3+, ESM/CJS dual output  
🎨 **DX First** - Clean API, great autocomplete, helpful error messages

## Installation

```bash
pnpm add @curious-coders/openapi-client-sdk

# Also install openapi-typescript to generate types
pnpm add -D openapi-typescript

# Optional: install axios if you want to use it as adapter
pnpm add axios
```

## Quick Start

### 1. Generate Types from OpenAPI Schema

```bash
# Generate types from your OpenAPI/Swagger spec
npx openapi-typescript https://api.example.com/openapi.json -o src/types/api-schema.d.ts

# Or from a local file
npx openapi-typescript ./openapi.yaml -o src/types/api-schema.d.ts
```

### 2. Create a Client

```typescript
import { createClient } from "@curious-coders/openapi-client-sdk";
import type { paths } from "./types/api-schema";

const client = createClient<paths>({
  baseUrl: "https://api.example.com",
  adapter: "fetch", // or 'axios'
  credentials: "include",
  timeout: 6000,
  headers: {
    "X-API-Key": "your-api-key",
  },
});
```

### 3. Make Type-Safe Requests

```typescript
// GET request - no params
const session = await client.get("/auth/session", {});

// GET with path params
const user = await client.get("/users/{id}", {
  params: { id: 123 },
});

// GET with query params
const users = await client.get("/users", {
  query: { page: 1, limit: 10, search: "john" },
});

// POST with body
const newPost = await client.post("/posts", {
  body: {
    title: "Hello World",
    content: "This is a post",
    published: true,
  },
});

// PATCH request
const updated = await client.patch("/posts/{id}", {
  params: { id: 456 },
  body: { title: "Updated Title" },
});

// DELETE request
await client.delete("/posts/{id}", {
  params: { id: 456 },
});
```

## Configuration

### Client Configuration

```typescript
interface ClientConfig {
  /** Base URL for all requests */
  baseUrl: string;

  /** HTTP adapter: 'fetch' (default) or 'axios' */
  adapter?: "fetch" | "axios";

  /** Default credentials mode for fetch */
  credentials?: RequestCredentials;

  /** Default timeout in milliseconds (0 = no timeout) */
  timeout?: number;

  /** Default headers for all requests */
  headers?: Record<string, string>;
}
```

### Request Configuration

```typescript
// Each request can override defaults
await client.get("/endpoint", {
  params: {
    /* path params */
  },
  query: {
    /* query params */
  },
  body: {
    /* request body */
  },
  headers: {
    /* custom headers */
  },
  timeout: 5000, // override timeout
  credentials: "include", // override credentials
  signal: abortController.signal, // for cancellation
});
```

## Status Code Discrimination

The library automatically adds status codes to responses, enabling type narrowing:

```typescript
const response = await client.get("/users/{id}", {
  params: { id: 123 },
});

// TypeScript knows all possible status codes from your OpenAPI spec
if (response.status === 200) {
  // response.data is typed for 200 response
  console.log(response.data.name);
} else if (response.status === 404) {
  // response.message is typed for 404 response
  console.log(response.message);
} else if (response.status === 500) {
  // Handle server error
}
```

## Using Different Adapters

### Fetch (Default)

```typescript
const client = createClient<paths>({
  baseUrl: "https://api.example.com",
  adapter: "fetch", // or omit, fetch is default
});
```

### Axios

```typescript
// First install axios: pnpm add axios

const client = createClient<paths>({
  baseUrl: "https://api.example.com",
  adapter: "axios",
});
```

## Advanced Usage

### Request Cancellation

```typescript
const controller = new AbortController();

// Cancel after 5 seconds
setTimeout(() => controller.abort(), 5000);

try {
  const response = await client.get("/slow-endpoint", {
    signal: controller.signal,
  });
} catch (error) {
  console.error("Request cancelled");
}
```

### Custom Timeout per Request

```typescript
// Override default timeout for specific requests
const response = await client.post("/heavy-operation", {
  body: { data: "..." },
  timeout: 30000, // 30 seconds
});
```

### Organizing API Calls

```typescript
// api/auth.ts
export const authApi = {
  signup: (email: string, password: string) =>
    client.post("/auth/signup", { body: { email, password } }),

  signin: (email: string, password: string) =>
    client.post("/auth/signin", { body: { email, password } }),

  signout: () => client.post("/auth/signout", { body: {} }),

  getSession: () => client.get("/auth/session", {}),
};

// api/users.ts
export const usersApi = {
  getById: (id: number) => client.get("/users/{id}", { params: { id } }),

  list: (page = 1, limit = 10) =>
    client.get("/users", { query: { page, limit } }),

  update: (id: number, data: any) =>
    client.patch("/users/{id}", { params: { id }, body: data }),
};

// Usage
import { authApi, usersApi } from "./api";

await authApi.signin("user@example.com", "password");
const users = await usersApi.list(1, 20);
```

## Type Utilities

The library exports useful type utilities you can use:

```typescript
import type {
  FilterPathsByMethod,
  RequestBody,
  PathParams,
  QueryParams,
  ResponseUnion,
} from "@curious-coders/openapi-client-sdk";

// Filter paths that support POST
type PostPaths = FilterPathsByMethod<paths, "post">;

// Get request body type for a specific endpoint
type SignupBody = RequestBody<paths, "/auth/signup", "post">;

// Get path params type
type UserIdParams = PathParams<paths, "/users/{id}", "get">;

// Get query params type
type UsersQuery = QueryParams<paths, "/users", "get">;
```

## Error Handling

```typescript
import { isTimeoutError } from "@curious-coders/openapi-client-sdk";

try {
  const response = await client.get("/endpoint", {});

  if (response.status >= 400) {
    // Handle error responses
    console.error("API Error:", response);
  }
} catch (error) {
  if (isTimeoutError(error)) {
    console.error("Request timed out");
  } else {
    console.error("Network error:", error);
  }
}
```

## Comparison with Other Libraries

| Feature               | @curious-coders/openapi-client-sdk | openapi-fetch | openapi-typescript-codegen |
| --------------------- | ---------------------------------- | ------------- | -------------------------- |
| Type Safety           | ✅ Full                            | ✅ Full       | ✅ Full                    |
| Zero Dependencies     | ✅ Yes                             | ✅ Yes        | ❌ No                      |
| Multiple Adapters     | ✅ Fetch, Axios                    | ❌ Fetch only | ✅ Multiple                |
| Code Generation       | ❌ No                              | ❌ No         | ✅ Yes                     |
| Bundle Size           | 🟢 ~2KB                            | 🟢 ~1KB       | 🔴 ~50KB+                  |
| Status Discrimination | ✅ Yes                             | ✅ Yes        | ⚠️ Partial                 |

## Requirements

- TypeScript 5.0+
- `openapi-typescript` ^6.0.0 or ^7.0.0
- Node.js 16+ or modern browser
- (Optional) axios if using axios adapter

## Contributing

Contributions are welcome! Please see our [Contributing Guide](CONTRIBUTING.md).

## License

MIT © Curious Coders

## Support

- 📖 [Documentation](https://github.com/curious-coders/openapi-client-sdk#readme)
- 🐛 [Issue Tracker](https://github.com/curious-coders/openapi-client-sdk/issues)
- 💬 [Discussions](https://github.com/curious-coders/openapi-client-sdk/discussions)

---

Made with ❤️ by [Curious Coders](https://github.com/curious-coders)
