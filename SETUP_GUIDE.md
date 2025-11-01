# Setup Guide

This guide will help you set up the project from scratch.

## Prerequisites

- Node.js 16+ installed
- npm or yarn or pnpm
- Git
- A GitHub account with access to @curious-coders organization

## Step-by-Step Setup

### 1. Create the Project Directory

```bash
mkdir openapi-client-sdk
cd openapi-client-sdk
```

### 2. Initialize Git

```bash
git init
```

### 3. Create All Files

Create the following directory structure:

```
openapi-client-sdk/
├── src/
│   ├── types/
│   │   ├── core.ts
│   │   ├── client.ts
│   │   └── index.ts
│   ├── adapters/
│   │   ├── base.ts
│   │   ├── fetch.ts
│   │   ├── axios.ts
│   │   └── index.ts
│   ├── client.ts
│   ├── utils.ts
│   └── index.ts
├── tests/
│   └── client.test.ts
├── examples/
│   └── basic-usage.ts
├── package.json
├── tsconfig.json
├── tsup.config.ts
├── vitest.config.ts
├── .gitignore
├── .npmignore
├── README.md
├── LICENSE
├── CHANGELOG.md
└── CONTRIBUTING.md
```

Copy all the code I provided into these files.

### 4. Install Dependencies

```bash
pnpm install
```

This will install all dev dependencies listed in package.json.

### 5. Verify TypeScript Setup

```bash
pnpm typecheck
```

Should complete without errors.

### 6. Build the Project

```bash
pnpm build
```

This should create a `dist/` folder with compiled files.

### 7. Run Tests

```bash
pnpm test
```

All tests should pass.

### 8. Create GitHub Repository

1. Go to GitHub and create a new repository under @curious-coders organization
2. Name it: `openapi-client-sdk`
3. Make it public
4. Don't initialize with README (we already have one)

### 9. Push to GitHub

```bash
git add .
git commit -m "feat: initial release of @curious-coders/openapi-client-sdk"
git branch -M main
git remote add origin git@github.com:curious-coders/openapi-client-sdk.git
git push -u origin main
```

### 10. Publish to npm (When Ready)

First, make sure you're logged in to npm:

```bash
npm login
```

Then publish:

```bash
npm publish --access public
```

Note: You'll need to be a member of @curious-coders organization on npm, or create it first.

## Verification Checklist

Before publishing, verify:

- [ ] All TypeScript files compile without errors
- [ ] Tests pass
- [ ] Build creates dist/ folder successfully
- [ ] README.md is complete and accurate
- [ ] package.json has correct version (0.1.0 for first release)
- [ ] LICENSE file is present
- [ ] .gitignore and .npmignore are configured
- [ ] Repository is pushed to GitHub
- [ ] You're logged into npm with correct account

## Development Commands

```bash
# Start development mode (watch)
pnpm dev

# Run tests
pnpm test

# Run tests with UI
pnpm test:ui

# Check test coverage
pnpm test:coverage

# Type check
pnpm typecheck

# Build for production
pnpm build
```

## Next Steps

1. **Test the Package Locally**

   ```bash
   # In your library directory
   npm link

   # In a test project
   npm link @curious-coders/openapi-client-sdk
   ```

2. **Create Example Projects**

   - Create a separate repo with working examples
   - Show real-world usage with different OpenAPI specs

3. **Add CI/CD**

   - Set up GitHub Actions for automated testing
   - Automated releases

4. **Documentation Site**

   - Consider setting up a docs site with VitePress or Docusaurus

5. **Community**
   - Enable GitHub Discussions
   - Create issue templates
   - Set up pull request templates

## Troubleshooting

### Build Fails

```bash
# Clean and rebuild
rm -rf dist node_modules
pnpm install
pnpm build
```

### Type Errors

```bash
# Check TypeScript version
pnpm list typescript

# Reinstall dependencies
rm -rf node_modules package-lock.json
pnpm install
```

### Tests Fail

```bash
# Run tests in watch mode to debug
pnpm test -- --watch
```

### Can't Publish to npm

1. Check if you're logged in: `npm whoami`
2. Check if package name is available: `npm view @curious-coders/openapi-client-sdk`
3. Make sure you have access to @curious-coders organization

## Support

If you run into issues:

1. Check existing issues on GitHub
2. Open a new issue with details
3. Reach out to the team

Good luck! 🚀
