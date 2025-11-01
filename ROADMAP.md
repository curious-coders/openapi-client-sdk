# Roadmap

This document outlines the planned features and improvements for `@curious-coders/openapi-client-sdk`.

## Current Version: v0.1.0 (Beta)

### ✅ Completed Features

- Core type utilities for OpenAPI type extraction
- Fetch adapter (built-in)
- Axios adapter (optional)
- Full TypeScript type inference
- Status code discrimination
- Request cancellation support
- Timeout configuration
- Custom headers support
- Path parameter replacement
- Query parameter serialization
- Request body serialization
- Comprehensive documentation
- Basic test suite

---

## v0.2.0 - Enhanced Features (Q1 2025)

### 🎯 Goals

Focus on developer experience and request/response handling improvements.

### Features

#### Middleware/Interceptor System

- [ ] Request interceptors
- [ ] Response interceptors
- [ ] Error interceptors
- [ ] Chainable middleware pattern
- [ ] Built-in middleware (logging, auth refresh, retry)

```typescript
client.use(async (request, next) => {
  console.log("Request:", request);
  const response = await next(request);
  console.log("Response:", response);
  return response;
});
```

#### Request/Response Transformers

- [ ] Request body transformers
- [ ] Response data transformers
- [ ] Custom serializers/deserializers
- [ ] Date handling (auto parse ISO strings)
- [ ] File upload helpers

#### Retry Logic

- [ ] Automatic retry on failure
- [ ] Exponential backoff
- [ ] Configurable retry conditions
- [ ] Max retry attempts
- [ ] Retry callbacks

```typescript
const client = createClient<paths>({
  baseUrl: "https://api.example.com",
  retry: {
    maxAttempts: 3,
    backoff: "exponential",
    retryOn: [500, 502, 503, 504],
  },
});
```

#### Enhanced Error Handling

- [ ] Typed error responses
- [ ] Error transformation
- [ ] Error callbacks
- [ ] Better error messages

---

## v0.3.0 - Advanced Features (Q2 2025)

### 🎯 Goals

Add advanced features for production applications.

### Features

#### Response Caching

- [ ] In-memory cache
- [ ] Cache invalidation strategies
- [ ] TTL support
- [ ] Cache key generation
- [ ] Per-endpoint cache configuration

```typescript
const client = createClient<paths>({
  baseUrl: "https://api.example.com",
  cache: {
    ttl: 60000, // 1 minute
    maxSize: 100,
    strategy: "lru",
  },
});
```

#### Request Batching

- [ ] Automatic request batching
- [ ] Configurable batch window
- [ ] Batch size limits
- [ ] Parallel request optimization

#### Progress Tracking

- [ ] Upload progress
- [ ] Download progress
- [ ] Progress callbacks
- [ ] Cancellable with progress

```typescript
await client.post("/upload", {
  body: fileData,
  onUploadProgress: (progress) => {
    console.log(`${progress.percent}% uploaded`);
  },
});
```

#### Mock Mode

- [ ] Built-in mocking for testing
- [ ] Mock data generators
- [ ] Delay simulation
- [ ] Error simulation

```typescript
const client = createClient<paths>({
  baseUrl: "https://api.example.com",
  mock: {
    enabled: true,
    delay: 500,
    responses: {
      "/users/{id}": { status: 200, data: mockUser },
    },
  },
});
```

#### Additional Adapters

- [ ] Superagent adapter
- [ ] Got adapter
- [ ] Undici adapter (Node.js native)
- [ ] Custom adapter support

---

## v0.4.0 - Real-time & Advanced Protocols (Q3 2025)

### 🎯 Goals

Support modern protocols and real-time communication.

### Features

#### WebSocket Support

- [ ] WebSocket connections
- [ ] Type-safe WebSocket messages
- [ ] Auto-reconnect
- [ ] Message queuing
- [ ] Heartbeat support

```typescript
const ws = client.websocket("/events", {
  onMessage: (data) => {
    // Fully typed data
  },
  reconnect: true,
});
```

#### Server-Sent Events (SSE)

- [ ] SSE connection support
- [ ] Type-safe event handling
- [ ] Auto-reconnect
- [ ] Event filtering

#### GraphQL Support (Experimental)

- [ ] GraphQL query support
- [ ] Type-safe GraphQL operations
- [ ] Fragment support
- [ ] GraphQL subscriptions

---

## v0.5.0 - Performance & Optimization (Q4 2025)

### 🎯 Goals

Optimize bundle size, performance, and tree-shaking.

### Features

#### Bundle Optimization

- [ ] Tree-shakeable exports
- [ ] Code splitting
- [ ] Reduce bundle size to <1KB core
- [ ] Optional features as separate imports

#### Performance Improvements

- [ ] Request deduplication
- [ ] Lazy adapter loading
- [ ] Memory optimization
- [ ] Connection pooling (Node.js)

#### Developer Tools

- [ ] DevTools extension
- [ ] Request/response inspector
- [ ] Performance profiler
- [ ] Type visualization

---

## v1.0.0 - Production Ready (2026)

### 🎯 Goals

Stable, well-tested, production-ready release.

### Requirements for v1.0.0

#### Testing & Quality

- [ ] 90%+ test coverage
- [ ] Integration tests
- [ ] E2E tests with real APIs
- [ ] Performance benchmarks
- [ ] Security audit
- [ ] Accessibility audit (for docs)

#### Documentation

- [ ] Complete API documentation
- [ ] Interactive examples
- [ ] Video tutorials
- [ ] Migration guides from v0.x
- [ ] Best practices guide
- [ ] Troubleshooting guide
- [ ] Performance guide

#### Community

- [ ] Issue templates
- [ ] PR templates
- [ ] Community guidelines
- [ ] Discord/Slack community
- [ ] Regular release schedule
- [ ] Public roadmap updates

#### Ecosystem

- [ ] Official plugins
- [ ] Framework integrations (React Query, SWR, etc.)
- [ ] CLI tools
- [ ] Code generators
- [ ] VS Code extension

---

## Future Considerations (Post v1.0.0)

### Advanced Features

- [ ] OpenTelemetry integration
- [ ] Distributed tracing
- [ ] Circuit breaker pattern
- [ ] Rate limiting
- [ ] Request prioritization
- [ ] Bi-directional streaming
- [ ] Multi-region support
- [ ] Service mesh integration

### Framework Integrations

- [ ] React hooks (`@curious-coders/openapi-client-react`)
- [ ] Vue composables (`@curious-coders/openapi-client-vue`)
- [ ] Angular services (`@curious-coders/openapi-client-angular`)
- [ ] Svelte stores (`@curious-coders/openapi-client-svelte`)
- [ ] Next.js integration
- [ ] Nuxt module

### Developer Experience

- [ ] AI-powered API discovery
- [ ] Auto-generated mock data
- [ ] API version management
- [ ] Contract testing tools
- [ ] API documentation generator
- [ ] Postman/Insomnia export

### Enterprise Features

- [ ] Multi-tenant support
- [ ] Authentication providers integration
- [ ] Audit logging
- [ ] Compliance tools (GDPR, SOC2)
- [ ] Team collaboration features
- [ ] Enterprise support

---

## Community Input

We welcome feedback and suggestions! Here's how to contribute to the roadmap:

### 📝 Suggest a Feature

1. Check [existing issues](https://github.com/curious-coders/openapi-client-sdk/issues)
2. Open a new issue with the `feature-request` label
3. Describe the use case and benefits
4. Include code examples if possible

### 🗳️ Vote on Features

- Use 👍 reactions on issues to vote for features
- Most requested features will be prioritized
- Check our [discussions](https://github.com/curious-coders/openapi-client-sdk/discussions) for feature polls

### 💬 Join the Discussion

- [GitHub Discussions](https://github.com/curious-coders/openapi-client-sdk/discussions)
- [Discord Community](#) (Coming soon)
- [Twitter Updates](#) (Coming soon)

---

## Release Schedule

- **Minor versions (0.x.0)**: Every 2-3 months
- **Patch versions (0.0.x)**: As needed for bug fixes
- **Major version (1.0.0)**: When all v1.0.0 requirements are met

## Version Support

- **Current version**: Full support, active development
- **Previous minor version**: Bug fixes only
- **Older versions**: Community support

---

## Deprecation Policy

Starting from v1.0.0:

- Features will be deprecated with at least 2 minor version warning
- Deprecated features will remain functional for at least 6 months
- Migration guides will be provided for all breaking changes
- Clear upgrade path for all deprecated features

---

## Contributing to Roadmap Features

Want to work on a roadmap feature? Great!

1. **Comment on the related issue** to express interest
2. **Wait for maintainer approval** before starting work
3. **Follow the contributing guide** (CONTRIBUTING.md)
4. **Keep PRs focused** on single features
5. **Include tests and documentation**

---

## Priority Legend

- 🔥 **High Priority**: Critical for next release
- ⭐ **Medium Priority**: Important but not urgent
- 💡 **Low Priority**: Nice to have, community-driven
- 🔬 **Experimental**: Proof of concept, may change
- 📋 **Planned**: Approved but not scheduled
- 🤔 **Under Discussion**: Gathering feedback

---

**Last Updated**: November 1, 2024  
**Next Review**: December 1, 2024

For the most up-to-date information, check our [GitHub Milestones](https://github.com/curious-coders/openapi-client-sdk/milestones).
