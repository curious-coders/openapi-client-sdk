# Troubleshooting Guide

Common issues and solutions when using `@curious-coders/openapi-client-sdk`.

## Table of Contents

- [Installation Issues](#installation-issues)
- [Type Errors](#type-errors)
- [Runtime Errors](#runtime-errors)
- [Network Issues](#network-issues)
- [Build Issues](#build-issues)
- [Performance Issues](#performance-issues)

---

## Installation Issues

### ❌ Package not found

```
npm ERR! 404 Not Found - GET https://registry.npmjs.org/@curious-coders/openapi-client-sdk
```

**Solution:**

- Package not yet published to npm
- Check package name spelling
- Make sure you have access to @curious-coders organization

```bash
# Verify package exists
npm view @curious-coders/openapi-client-sdk

# Try installing with full registry URL
npm install @curious-coders/openapi-client-sdk --registry=https://registry.npmjs.org/
```

### ❌ Peer dependency warnings

```
npm WARN peer dep missing: openapi-typescript@^6.0.0 || ^7.0.0
```

**Solution:**
Install required peer dependencies:

```bash
npm install openapi-typescript
```

### ❌ Axios not found (when using axios adapter)

```
Error: Cannot find module 'axios'
```

**Solution:**
Axios is optional. Install it if you want to use axios adapter:

```bash
npm install axios
```

---

## Type Errors

### ❌ Type 'paths' does not satisfy the constraint

```typescript
const client = createClient<paths>({...})
//                          ~~~~~ Type error
```

**Problem:** Your generated types file might not be in the correct format.

**Solution:**

1. Regenerate types using `openapi-typescript`:

   ```bash
   npx openapi-typescript https://api.example.com/openapi.json -o api-schema.d.ts
   ```

2. Check that your import is correct:

   ```typescript
   import type { paths } from "./api-schema"; // ✅ Correct
   import { paths } from "./api-schema"; // ❌ Wrong (not type import)
   ```

3. Verify your OpenAPI spec is valid

### ❌ Property does not exist on type

```typescript
const response = await client.get("/users/{id}", {
  params: { id: 123 },
});

console.log(response.name);
//                   ~~~~ Property 'name' does not exist
```

**Problem:** You need to check the status code first for type narrowing.

**Solution:**

```typescript
const response = await client.get("/users/{id}", {
  params: { id: 123 },
});

if (response.status === 200) {
  console.log(response.name); // ✅ Now TypeScript knows this exists
}
```

### ❌ Argument of type 'string' is not assignable to parameter

```typescript
const path = "/users/123";
await client.get(path, {}); // ❌ Error
```

**Problem:** Dynamic paths lose type information.

**Solution:**
Use literal types or const assertions:

```typescript
// Option 1: Use literal
await client.get("/users/{id}", { params: { id: 123 } }); // ✅

// Option 2: Use const assertion
const path = "/users/{id}" as const;
await client.get(path, { params: { id: 123 } }); // ✅

// Option 3: Create a typed helper
const getUser = (id: number) => client.get("/users/{id}", { params: { id } });
await getUser(123); // ✅
```

### ❌ Property 'params' is missing

```typescript
await client.get("/users/{id}", {}); // ❌ Missing params
```

**Problem:** Path parameters are required when defined in OpenAPI spec.

**Solution:**
Always provide required parameters:

```typescript
await client.get("/users/{id}", {
  params: { id: 123 }, // ✅ Required
});
```

### ❌ Cannot find name 'RequestCredentials'

```typescript
const client = createClient<paths>({
  credentials: "include", // ❌ Type error
});
```

**Problem:** Missing TypeScript DOM types.

**Solution:**
Add DOM lib to your tsconfig.json:

```json
{
  "compilerOptions": {
    "lib": ["ES2020", "DOM"]
  }
}
```

---

## Runtime Errors

### ❌ Missing URL parameter

```
Error: Missing required path parameter: id
```

**Problem:** Path parameter not provided in params object.

**Solution:**

```typescript
// ❌ Wrong
await client.get("/users/{id}", {});

// ✅ Correct
await client.get("/users/{id}", {
  params: { id: 123 },
});
```

### ❌ Request timed out

```
Error: Request timed out after 6000ms
```

**Problem:** Request took longer than configured timeout.

**Solution:**

```typescript
// Increase timeout for this request
await client.get("/slow-endpoint", {
  timeout: 30000, // 30 seconds
});

// Or increase default timeout
const client = createClient<paths>({
  baseUrl: "https://api.example.com",
  timeout: 30000, // 30 seconds default
});
```

### ❌ Unexpected token in JSON

```
SyntaxError: Unexpected token '<' in JSON at position 0
```

**Problem:** Server returned HTML instead of JSON (often an error page).

**Solution:**

1. Check if the URL is correct
2. Check if the API is running
3. Look at network tab in browser DevTools
4. Server might be returning error page

```typescript
try {
  const response = await client.get("/endpoint", {});
} catch (error) {
  console.error("Request failed:", error);
  // Check network tab for actual response
}
```

### ❌ Network request failed

```
TypeError: Failed to fetch
```

**Problem:** Network error, CORS issue, or API is down.

**Solution:**

1. Check if API is accessible
2. Check CORS configuration on server
3. Check network connectivity
4. Use proper error handling

```typescript
try {
  const response = await client.get("/endpoint", {});
} catch (error) {
  if (error instanceof TypeError && error.message.includes("fetch")) {
    console.error("Network error - check API availability and CORS");
  }
  throw error;
}
```

### ❌ axios is not installed

```
Error: axios is not installed. Please install it with: npm install axios
```

**Problem:** Using axios adapter without installing axios.

**Solution:**

```bash
npm install axios
```

Or switch to fetch adapter:

```typescript
const client = createClient<paths>({
  baseUrl: "https://api.example.com",
  adapter: "fetch", // or omit, fetch is default
});
```

---

## Network Issues

### ❌ CORS errors in browser

```
Access to fetch at 'https://api.example.com' has been blocked by CORS policy
```

**Problem:** Server not configured for CORS, or wrong origin.

**Solution:**

1. Configure CORS on server (backend fix)
2. Use credentials if needed:
   ```typescript
   const client = createClient<paths>({
     baseUrl: "https://api.example.com",
     credentials: "include", // For cookies
   });
   ```
3. For development, use a proxy

### ❌ 401 Unauthorized

**Problem:** Missing or invalid authentication.

**Solution:**

```typescript
// Add auth header
const client = createClient<paths>({
  baseUrl: "https://api.example.com",
  headers: {
    Authorization: "Bearer your-token-here",
  },
});

// Or per request
await client.get("/protected", {
  headers: {
    Authorization: "Bearer your-token-here",
  },
});
```

### ❌ 404 Not Found

**Problem:** Wrong URL or API endpoint doesn't exist.

**Solution:**

1. Verify the path in your OpenAPI spec
2. Check baseUrl configuration
3. Check if path parameters are correct

```typescript
// Check your baseUrl doesn't have trailing slash conflicts
const client = createClient<paths>({
  baseUrl: "https://api.example.com", // ✅ No trailing slash
});

// Verify path
await client.get("/users/{id}", {
  params: { id: 123 }, // Becomes: /users/123
});
```

---

## Build Issues

### ❌ Cannot find module '@curious-coders/openapi-client-sdk'

**Problem:** Module not resolved correctly.

**Solution:**

1. Check installation: `npm list @curious-coders/openapi-client-sdk`
2. Clear node_modules and reinstall:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```
3. Check TypeScript moduleResolution:
   ```json
   {
     "compilerOptions": {
       "moduleResolution": "bundler" // or "node16"
     }
   }
   ```

### ❌ Build fails with type errors

**Problem:** TypeScript version mismatch or misconfiguration.

**Solution:**

1. Check TypeScript version (5.0+ required):
   ```bash
   npm list typescript
   ```
2. Update if needed:
   ```bash
   npm install -D typescript@latest
   ```
3. Check tsconfig.json settings:
   ```json
   {
     "compilerOptions": {
       "strict": true,
       "esModuleInterop": true,
       "skipLibCheck": true
     }
   }
   ```

### ❌ Module not found in Vite

**Problem:** Vite can't resolve the module.

**Solution:**
Add to vite.config.ts:

```typescript
import { defineConfig } from "vite";

export default defineConfig({
  optimizeDeps: {
    include: ["@curious-coders/openapi-client-sdk"],
  },
});
```

---

## Performance Issues

### ❌ Slow requests

**Problem:** Requests taking too long.

**Solution:**

1. Check network tab in DevTools
2. Add timeout to fail fast:
   ```typescript
   const client = createClient<paths>({
     baseUrl: "https://api.example.com",
     timeout: 5000, // 5 seconds
   });
   ```
3. Consider caching (coming in v0.3.0)

### ❌ Large bundle size

**Problem:** Bundle too large.

**Solution:**

1. Use tree-shaking (automatic with modern bundlers)
2. Import only what you need:

   ```typescript
   // ✅ Good - tree-shakeable
   import { createClient } from "@curious-coders/openapi-client-sdk";

   // ❌ Avoid if possible
   import * as sdk from "@curious-coders/openapi-client-sdk";
   ```

3. Use code splitting for large apps

### ❌ Memory leaks

**Problem:** Memory usage growing over time.

**Solution:**

1. Cancel requests when components unmount:

   ```typescript
   const controller = new AbortController();

   await client.get("/endpoint", {
     signal: controller.signal,
   });

   // On cleanup
   controller.abort();
   ```

2. Don't create new client instances unnecessarily:

   ```typescript
   // ✅ Create once
   export const apiClient = createClient<paths>({...});

   // ❌ Don't create in every component
   function Component() {
     const client = createClient<paths>({...}); // Memory leak!
   }
   ```

---

## Getting Help

If you're still stuck:

1. **Check existing issues**: [GitHub Issues](https://github.com/curious-coders/openapi-client-sdk/issues)
2. **Search discussions**: [GitHub Discussions](https://github.com/curious-coders/openapi-client-sdk/discussions)
3. **Ask for help**: [Open a new issue](https://github.com/curious-coders/openapi-client-sdk/issues/new)

When asking for help, please include:

- Your code (minimal reproducible example)
- Error messages (full stack trace)
- Environment (Node version, TypeScript version, etc.)
- What you've already tried

---

## Debugging Tips

### Enable verbose logging

```typescript
// Add request/response logging
const client = createClient<paths>({
  baseUrl: "https://api.example.com",
});

// Wrap calls to log
const get = client.get;
client.get = async (...args) => {
  console.log("Request:", args);
  try {
    const response = await get.apply(client, args);
    console.log("Response:", response);
    return response;
  } catch (error) {
    console.error("Error:", error);
    throw error;
  }
};
```

### Check generated types

```typescript
// Verify your paths type
import type { paths } from "./api-schema";

// Log the type (hover in IDE)
type Check = keyof paths;
```

### Test with curl

```bash
# Test if API works outside your app
curl -X GET 'https://api.example.com/users/123' \
  -H 'Content-Type: application/json'
```

---

**Last Updated**: November 1, 2024
