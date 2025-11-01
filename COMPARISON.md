# Comparison with Other Libraries

This document compares `@curious-coders/openapi-client-sdk` with other popular OpenAPI/Swagger client libraries to help you choose the right tool for your project.

## Quick Comparison Table

| Feature                        | @curious-coders/openapi-client-sdk | openapi-fetch   | openapi-typescript-codegen | swagger-typescript-api | Orval           |
| ------------------------------ | ---------------------------------- | --------------- | -------------------------- | ---------------------- | --------------- |
| **Approach**                   | Runtime wrapper                    | Runtime wrapper | Code generation            | Code generation        | Code generation |
| **Type Safety**                | ✅ Full                            | ✅ Full         | ✅ Full                    | ✅ Full                | ✅ Full         |
| **Zero Dependencies**          | ✅ Yes                             | ✅ Yes          | ❌ No                      | ❌ No                  | ❌ No           |
| **Multiple Adapters**          | ✅ Fetch, Axios                    | ❌ Fetch only   | ✅ Multiple                | ✅ Axios, Fetch        | ✅ Multiple     |
| **Bundle Size (min+gzip)**     | ~2KB                               | ~1KB            | ~50KB+                     | ~30KB+                 | ~40KB+          |
| **Status Code Discrimination** | ✅ Yes                             | ✅ Yes          | ⚠️ Partial                 | ⚠️ Partial             | ✅ Yes          |
| **Setup Complexity**           | 🟢 Easy                            | 🟢 Easy         | 🟡 Medium                  | 🟡 Medium              | 🔴 Complex      |
| **Learning Curve**             | 🟢 Low                             | 🟢 Low          | 🟡 Medium                  | 🟡 Medium              | 🟢 Low          |
| **Customization**              | 🟢 High                            | 🟡 Medium       | 🟢 High                    | 🟡 Medium              | 🟢 High         |
| **TypeScript Version**         | 5.0+                               | 4.7+            | 4.x+                       | 4.x+                   | 4.x+            |
| **Node.js Support**            | ✅ Yes                             | ✅ Yes          | ✅ Yes                     | ✅ Yes                 | ✅ Yes          |
| **Browser Support**            | ✅ Modern                          | ✅ Modern       | ✅ All                     | ✅ All                 | ✅ Modern       |
| **Active Maintenance**         | ✅ Active                          | ✅ Active       | ⚠️ Moderate                | ✅ Active              | ✅ Active       |

---

## Detailed Comparisons

### vs openapi-fetch

**openapi-fetch** is the closest alternative to our library.

#### Similarities

- ✅ Runtime wrapper approach (no code generation)
- ✅ Full type inference from `openapi-typescript`
- ✅ Minimal bundle size
- ✅ Zero runtime dependencies
- ✅ Status code discrimination

#### Differences

| Aspect             | @curious-coders/openapi-client-sdk          | openapi-fetch            |
| ------------------ | ------------------------------------------- | ------------------------ |
| **Adapters**       | Fetch, Axios, extensible                    | Fetch only               |
| **API Style**      | `client.get(path, config)`                  | `client.GET(path, init)` |
| **Config Options** | More extensive (timeout, credentials, etc.) | Basic fetch init         |
| **Middleware**     | Planned for v0.2.0                          | Not available            |
| **Customization**  | Higher flexibility                          | Limited to fetch API     |

**Choose openapi-fetch if:**

- You only need fetch
- You want the absolute smallest bundle (~1KB)
- You prefer their API style

**Choose @curious-coders/openapi-client-sdk if:**

- You want adapter flexibility (Axios, etc.)
- You need more configuration options
- You want upcoming features (middleware, caching, etc.)
- You prefer a more traditional API style

---

### vs openapi-typescript-codegen

**openapi-typescript-codegen** generates full SDK code from OpenAPI specs.

#### Approach Difference

- **openapi-typescript-codegen**: Generates complete client code files
- **@curious-coders/openapi-client-sdk**: Runtime wrapper with types

#### Pros of Code Generation (openapi-typescript-codegen)

- ✅ More IDE features (jump to definition, etc.)
- ✅ Can customize generated code
- ✅ No runtime dependency on library
- ✅ Better tree-shaking in some cases

#### Cons of Code Generation

- ❌ Large generated files (~50KB+)
- ❌ Must regenerate on API changes
- ❌ More complex build setup
- ❌ Generated code can be hard to debug
- ❌ Customization requires template editing

#### Pros of Runtime Wrapper (@curious-coders/openapi-client-sdk)

- ✅ Tiny bundle size (~2KB)
- ✅ No generated code to commit
- ✅ Just regenerate types on API changes
- ✅ Simple setup
- ✅ Easy to customize at runtime

#### Cons of Runtime Wrapper

- ❌ Slightly less IDE integration
- ❌ Runtime dependency (minimal)

**Choose openapi-typescript-codegen if:**

- You want maximum IDE features
- You don't mind large generated files
- You rarely update your API specs
- You need to customize generated code

**Choose @curious-coders/openapi-client-sdk if:**

- You want minimal bundle size
- Your API changes frequently
- You prefer simple setup
- You want runtime flexibility

---

### vs swagger-typescript-api

**swagger-typescript-api** is another code generation tool.

#### Similar to openapi-typescript-codegen

- Code generation approach
- Larger bundle size
- More setup complexity

#### Key Differences

- More configuration options
- Better Swagger 2.0 support
- Different generated code style
- Active development

**Choose swagger-typescript-api if:**

- You're using Swagger 2.0
- You need specific code generation features
- You prefer their generated code style

**Choose @curious-coders/openapi-client-sdk if:**

- You want runtime flexibility
- You prefer smaller bundle size
- You want simpler setup

---

### vs Orval

**Orval** is a comprehensive OpenAPI code generator.

#### Orval Strengths

- ✅ Very feature-rich
- ✅ React Query integration
- ✅ Zod/Yup validation schemas
- ✅ Mock data generation
- ✅ Multiple backend targets

#### Orval Complexity

- More complex configuration
- Steeper learning curve
- Larger bundle size
- More dependencies

**Choose Orval if:**

- You need React Query integration
- You want generated validation schemas
- You need mock data generation
- You're building a complex application

**Choose @curious-coders/openapi-client-sdk if:**

- You want simpler setup
- You prefer runtime flexibility
- You don't need validation schemas
- You want smaller bundle size
- You're not tied to React

---

## Use Case Recommendations

### 🎯 Choose @curious-coders/openapi-client-sdk when:

1. **Small to Medium Projects**

   - You want minimal setup
   - Bundle size matters
   - Simple API client needs

2. **Frequently Changing APIs**

   - API is in active development
   - You update specs regularly
   - Don't want to regenerate code constantly

3. **Multiple HTTP Clients**

   - Team uses different HTTP libraries
   - Want adapter flexibility
   - Need to support both fetch and axios

4. **Node.js & Browser**

   - Building full-stack applications
   - Need consistent client in both environments
   - Want modern TypeScript features

5. **Clean Codebase**
   - Don't want generated code in repo
   - Prefer runtime solutions
   - Value simplicity

### 🎯 Choose openapi-fetch when:

1. **Fetch-only Projects**

   - Only using native fetch
   - Don't need adapter flexibility
   - Want absolute smallest bundle

2. **Modern Browser-only**
   - Not supporting older browsers
   - Prefer their API style

### 🎯 Choose Code Generation (openapi-typescript-codegen, swagger-typescript-api) when:

1. **Large Enterprise Projects**

   - Need maximum IDE features
   - Want code ownership
   - Have complex customization needs

2. **Stable APIs**

   - API doesn't change often
   - Can afford regeneration overhead
   - Want complete SDK functionality

3. **Offline-first**
   - Need to work without library dependency
   - Want self-contained SDK
   - Bundle size not critical

### 🎯 Choose Orval when:

1. **React + React Query**

   - Building React application
   - Using React Query
   - Want full integration

2. **Need Validation**

   - Require runtime validation
   - Using Zod or Yup
   - Want generated schemas

3. **Complex Requirements**
   - Need advanced features
   - Have time for setup
   - Bundle size not critical

---

## Migration Guides

### From openapi-fetch

```typescript
// Before (openapi-fetch)
import createClient from "openapi-fetch";
import type { paths } from "./api";

const client = createClient<paths>({ baseUrl: "https://api.example.com" });
const { data, error } = await client.GET("/users/{id}", {
  params: { path: { id: 123 } },
});

// After (@curious-coders/openapi-client-sdk)
import { createClient } from "@curious-coders/openapi-client-sdk";
import type { paths } from "./api";

const client = createClient<paths>({ baseUrl: "https://api.example.com" });
const response = await client.get("/users/{id}", {
  params: { id: 123 },
});
```

### From Generated SDK

```typescript
// Before (generated code)
import { UsersApi, Configuration } from "./generated";

const api = new UsersApi(
  new Configuration({
    basePath: "https://api.example.com",
  })
);
const user = await api.getUserById(123);

// After (@curious-coders/openapi-client-sdk)
import { createClient } from "@curious-coders/openapi-client-sdk";
import type { paths } from "./api-schema";

const client = createClient<paths>({
  baseUrl: "https://api.example.com",
});
const response = await client.get("/users/{id}", {
  params: { id: 123 },
});
```

---

## Performance Benchmarks

### Bundle Size (Production Build)

```
openapi-fetch:                    ~1.0 KB
@curious-coders/openapi-client-sdk: ~2.0 KB
swagger-typescript-api (generated): ~30 KB
openapi-typescript-codegen (generated): ~50 KB
Orval (with React Query):          ~40 KB
```

### Runtime Performance

All libraries have similar runtime performance for basic operations. The main differences are in:

- Bundle size (affects initial load)
- Type checking (compile-time only)
- Network performance (depends on adapter)

---

## Ecosystem Comparison

### Documentation Quality

1. **openapi-fetch**: ⭐⭐⭐⭐⭐ Excellent
2. **@curious-coders/openapi-client-sdk**: ⭐⭐⭐⭐⭐ Excellent (you're reading it!)
3. **Orval**: ⭐⭐⭐⭐ Good
4. **openapi-typescript-codegen**: ⭐⭐⭐ Fair
5. **swagger-typescript-api**: ⭐⭐⭐ Fair

### Community Size

1. **openapi-fetch**: Large, growing
2. **swagger-typescript-api**: Large, established
3. **Orval**: Medium, active
4. **openapi-typescript-codegen**: Large, moderate activity
5. **@curious-coders/openapi-client-sdk**: New, growing

### Framework Integration

- **Orval**: ✅ Best (React Query built-in)
- **Others**: ⚠️ Manual integration needed

---

## Conclusion

**@curious-coders/openapi-client-sdk** is ideal for projects that want:\*\*

- 🚀 Simple setup and minimal configuration
- 📦 Small bundle size
- 🔌 Adapter flexibility (fetch, axios, custom)
- 🎯 Type-safe API calls
- 🔄 Frequently changing APIs
- 🛠️ Runtime customization

**Not recommended for:**

- Maximum IDE features (use code generation)
- React Query integration (use Orval)
- Fetch-only absolute minimal size (use openapi-fetch)

---

**Have questions about choosing the right library?**

- [Open a discussion](https://github.com/curious-coders/openapi-client-sdk/discussions)
- [Check our FAQ](#)
- [Join our Discord](#)

---

**Last Updated**: November 1, 2024
