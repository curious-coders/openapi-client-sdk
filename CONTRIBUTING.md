# Contributing to @curious-coders/openapi-client-sdk

Thank you for your interest in contributing! We welcome contributions from everyone.

## Getting Started

1. **Fork the repository**
2. **Clone your fork**
   ```bash
   git clone https://github.com/YOUR_USERNAME/openapi-client-sdk.git
   cd openapi-client-sdk
   ```
3. **Install dependencies**
   ```bash
   pnpm install
   ```
4. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Workflow

### Building

```bash
pnpm build
```

This compiles TypeScript and creates both ESM and CJS outputs in the `dist/` folder.

### Development Mode

```bash
pnpm dev
```

Runs tsup in watch mode for rapid development.

### Running Tests

```bash
pnpm test
```

Runs the test suite with Vitest.

### Type Checking

```bash
npx tsc --noEmit
```

Checks for TypeScript errors without emitting files.

## Project Structure

```
src/
├── types/          # Type utilities and definitions
│   ├── core.ts     # Core OpenAPI type extractors
│   ├── client.ts   # Client configuration types
│   └── index.ts    # Type exports
├── adapters/       # HTTP adapters
│   ├── base.ts     # Adapter interface
│   ├── fetch.ts    # Fetch implementation
│   ├── axios.ts    # Axios implementation
│   └── index.ts    # Adapter exports
├── client.ts       # Main client implementation
├── utils.ts        # Helper functions
└── index.ts        # Main entry point
```

## Code Style

- Use TypeScript strict mode
- Follow existing code style (enforced by TypeScript compiler)
- Write descriptive commit messages
- Add JSDoc comments for public APIs
- Keep functions small and focused

## Adding a New HTTP Adapter

To add support for a new HTTP client:

1. Create a new file in `src/adapters/` (e.g., `superagent.ts`)
2. Implement the `HttpAdapter` interface from `base.ts`
3. Export a factory function (e.g., `createSuperagentAdapter`)
4. Add exports to `src/adapters/index.ts`
5. Update README.md with usage examples
6. Add tests

Example:

```typescript
// src/adapters/superagent.ts
import type {
  HttpAdapter,
  AdapterConfig,
  AdapterRequest,
  AdapterResponse,
} from "./base";

export class SuperagentAdapter implements HttpAdapter {
  constructor(config: AdapterConfig = {}) {
    // Initialize
  }

  async request<T>(config: AdapterRequest): Promise<AdapterResponse<T>> {
    // Implementation
  }
}

export function createSuperagentAdapter(config?: AdapterConfig): HttpAdapter {
  return new SuperagentAdapter(config);
}
```

## Testing

- Write tests for new features
- Ensure existing tests pass
- Aim for good test coverage
- Test both happy path and error cases

## Documentation

- Update README.md for new features
- Add JSDoc comments to public APIs
- Update CHANGELOG.md following [Keep a Changelog](https://keepachangelog.com/)
- Add examples to `examples/` directory

## Pull Request Process

1. **Update documentation** - README, CHANGELOG, JSDoc comments
2. **Write tests** - Ensure tests pass and coverage is maintained
3. **Run the build** - Make sure `pnpm build` succeeds
4. **Commit with clear messages** - Follow conventional commits format
5. **Create PR** - Provide a clear description of changes
6. **Respond to feedback** - Be open to suggestions and changes

### Commit Message Format

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```
type(scope): description

[optional body]

[optional footer]
```

Types:

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

Examples:

```
feat(adapters): add support for superagent
fix(client): handle empty response bodies correctly
docs(readme): add axios adapter examples
test(utils): add tests for buildUrl function
```

## Release Process

Releases are handled by maintainers:

1. Update version in `package.json`
2. Update `CHANGELOG.md`
3. Create a git tag
4. Push to GitHub
5. Publish to npm

## Questions?

- Open an issue for bugs or feature requests
- Start a discussion for questions or ideas
- Reach out to maintainers

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Focus on constructive feedback
- Help maintain a positive community

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
