# Next.js Template with Ant Design

This is a [Next.js](https://nextjs.org) project template configured with [Ant Design](https://ant.design/) UI components and [Jest](https://jestjs.io/) for testing.

## Features

- [Next.js 15](https://nextjs.org/) with App Router
- [Ant Design 5](https://ant.design/) for UI components
- [TypeScript](https://www.typescriptlang.org/) for type safety
- [Jest](https://jestjs.io/) and testing utilities for unit testing
- [pnpm](https://pnpm.io/) for efficient package management

## Getting Started

### Prerequisites

- Node.js v22.13.1
- pnpm package manager

Make sure you have Node.js and pnpm installed. We recommend using pnpm for faster, more efficient dependency management.

### Installation

```bash
# Install dependencies
pnpm install

# Run the development server
pnpm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

The project follows a modern architecture that promotes scalability and maintainability:

```
├── __tests__/               # Jest test files
│   └── api/                 # API route tests
├── public/                  # Static assets
├── src/                     # Source code
│   ├── app/                 # Next.js App Router structure
│   │   ├── (routes)/        # App routes with route grouping
│   │   ├── layout.tsx       # Root layout for the application
│   │   ├── page.tsx         # / page component
│   │   └── api/
│   │       └── [api_path]/  # API endpoint
│   ├── components/          # Reusable UI components
│   ├── features/            # Feature-based modules
│   │   └── [feature_name]/
│   │       ├── components/  # Components used in feature
│   │       ├── hooks/       # Custom React hooks for feature-specific state management and logic
│   │       └── services/    # Service modules for API calls, data fetching, and external service integration
│   └── libs/                # Utility functions and shared logic
```

## Testing

This project uses Jest for unit testing, including API route tests:

```bash
# Run tests
pnpm test

# Run tests with coverage
pnpm test:coverage
```

## Why Ant Design?

Ant Design provides a comprehensive set of high-quality React components for building elegant user interfaces. It's well-documented, widely adopted, and works seamlessly with Next.js.

## Why pnpm?

- If you're working on large projects or monorepos, pnpm makes things faster and more manageable.
- It enforces stricter dependency usage (no "accidentally works because it's globally installed").
- Companies like Vercel, Turborepo, and even Next.js docs suggest using pnpm now.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Ant Design Documentation](https://ant.design/docs/react/introduce)
- [Jest Documentation](https://jestjs.io/docs/getting-started)
