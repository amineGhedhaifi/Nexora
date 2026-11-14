# Nexora — Project Instructions

## Project Overview

Nexora is a full-stack e-commerce application with a web client and a
mobile client that share one backend.

The application supports guest users and authenticated clients.
Online payment processing is not implemented.

## Technology Stack

### Web frontend

- React
- TypeScript

### Mobile app

- Expo SDK 58 (React Native 0.88)
- TypeScript with strict mode
- Expo Router (file-based routing)
- Plain `StyleSheet` with a `useTheme()` hook. NativeWind is not used.
- AsyncStorage for local persistence (theme, guest cart, guest orders)

### Backend

- Node.js
- Express
- TypeScript
- Prisma ORM 7
- Neon PostgreSQL
- Zod for validation

## Project Structure

- `frontend/`: React web application.
- `mobile/`: Expo mobile application.
- `backend/`: Express API and backend logic.
- `backend/prisma/`: Prisma schema and database-related files.
- `backend/prisma/models/`: Prisma model definitions.

Always inspect the actual project structure before assuming
the location or name of a file.

### Mobile structure (inside `mobile/`)

- `src/app/`: Expo Router routes. The `@/` alias points to `src/`.
- `src/app/(tabs)/`: the five tabs (Home, Shop, Cart, Orders, Account).
- `src/app/products/[id].tsx`: product details, opened over the tab bar.
- `src/components/ui/`: reusable, generic components (Button, Chip,
  IconButton, SearchInput, QuantityStepper).
- `src/components/shared/`: shared domain components (Logo, Price,
  ProductImage).
- `src/components/<feature>/`: feature-specific components
  (home, shop, cart).
- `src/context/`: React context providers (CartProvider and `useCart()`).
- `src/theme/`: design tokens (`tokens.ts`), light/dark colors, and
  `ThemeProvider` with `useTheme()`.
- `src/data/`: mock data. Provisional, replaced when wiring the backend.
- `src/types/`: shared TypeScript types.

## Architecture and Coding Conventions

- Follow the existing architecture and naming conventions.
- The backend uses a feature-based structure.
- Keep routes, controllers, services, schemas, and middleware
  separated according to existing patterns.
- Reuse existing utilities, types, hooks, components, and services.
- Avoid duplicating existing functionality.
- Use Prisma for database access.
- Use Zod for request validation where appropriate.
- Keep TypeScript types accurate and avoid `any` unless justified.
- Keep changes focused on the requested task.

### Mobile conventions

- Never hard-code colors, spacing, radii, font names, or font sizes.
  Use `useTheme()` for colors and the values from `src/theme/tokens.ts`
  for everything else.
- Every screen must work in both light and dark mode.
- Interactive elements must be at least `MIN_TOUCH` (44) points and have
  an `accessibilityRole` and `accessibilityLabel`.
- Screens with a `FlatList` use a plain `View` as root. Never nest a
  `FlatList` inside a `ScrollView`.
- Use `useSafeAreaInsets()` for safe-area padding. Screens opened over
  the tab bar must pad the bottom themselves.
- Screens read shared state through hooks such as `useCart()` and
  `useTheme()`. They never read AsyncStorage directly.
- Do not add NativeWind or other styling libraries unless explicitly asked.
- Do not add dependencies without a clear reason. Use `npx expo install`
  for Expo-compatible packages.
- Product routes use the product `id`: `/products/[id]` (not the slug).

## Business Rules

- Guest users can maintain a shopping cart and place orders.
- Authenticated clients can use their accounts.
- Online payments are not supported.
- Order statuses are ordered, shipping, and delivered.
- Product images use local storage.

### Mobile data rules

- Guests: the cart and orders are stored in AsyncStorage. The provider
  loads on startup and saves on every change.
- Authenticated users: the cart and orders come from the existing backend
  models through the API.
- The provider is the only place that knows where data lives. Screens must
  not know whether it comes from AsyncStorage or the backend.
- Logging in requires merging the guest cart into the account cart. Design
  this inside the provider.

Preserve these requirements unless explicitly instructed otherwise.

## Mobile Workflow

- Build UI first with typed mock data, then wire each slice to the backend.
- Mock data and types in `src/data/` and `src/types/` are provisional.
  Verify them against the backend when wiring. Known guesses: product shape
  (price as a number, `imageUrl`), category shape (`slug`), and currency (USD).
- Refresh tokens are cookie-based on web and may need a mobile-compatible
  change. Ask before touching the backend.
- The developer is learning Expo and types components manually. Work in
  small steps, one piece at a time, and explain the reasoning behind each
  choice.

## Working with the Codebase

Before implementing a feature:

1. Identify the relevant files and existing implementation.
2. Inspect the dependencies that could be affected.
3. Reuse existing patterns and abstractions where appropriate.
4. Identify any database, API, or frontend changes required.
5. Ask for clarification if a significant requirement is ambiguous.

Do not explore unrelated parts of the repository.

Do not rewrite working functionality or introduce unnecessary
dependencies without a clear reason.

Do not assume a feature is missing before searching for it.

## Making Changes

- Make changes directly in the relevant existing files.
- Avoid modifying unrelated files.
- Preserve existing behavior unless the task requires changing it.
- Do not replace established architectural patterns without justification.
- Never expose secrets, credentials, or environment variable values.
- Do not modify environment files or perform destructive database
  operations unless explicitly authorized.
- Do not change the backend while working on the mobile app without asking first.

## Verification

After implementing a change:

- Run the relevant tests when available.
- Run the appropriate TypeScript checks (`npx tsc --noEmit` in `mobile/`
  for the mobile app).
- Run the linter and the relevant build command when appropriate.
- Report any checks that could not be completed.
- Do not claim that a check passed unless it was actually executed.
- UI changes cannot be verified by type checks alone. State what needs to be
  checked visually, including light and dark mode.

## Communication

Before making substantial changes, briefly explain the implementation plan.

After completing a task, summarize:

- What changed.
- Which files were modified.
- Which checks were performed.
- Any remaining issues or limitations.
