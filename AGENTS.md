# AGENTS.md — Slooze Commodities Management System

## Project Overview

Slooze is a full-stack **Commodities Management System** with role-based access control.
Managers oversee a dashboard and manage products; Store Keepers view and edit products.
The stack is **NestJS + GraphQL + Prisma** (server) and **Next.js + Apollo Client** (client).

---

## Architecture

```
┌──────────────────────┐        GraphQL         ┌──────────────────────────┐
│   Next.js Client     │  ◄─── (HTTP/WS) ───►  │   NestJS Server          │
│   (Apollo Client)    │     localhost:4000      │   (Apollo + Prisma)      │
│   localhost:3000     │                         │   SQLite (dev.db)        │
└──────────────────────┘                         └──────────────────────────┘
```

- **Client** → Next.js 16 App Router, TypeScript, Tailwind CSS, shadcn/ui, Apollo Client
- **Server** → NestJS 10, GraphQL code-first, Prisma ORM, JWT auth, SQLite
- **Auth** → Custom JWT (no Supabase). Token stored in localStorage, sent via `Authorization` header.

---

## Tech Stack

| Layer      | Technology                                    |
| ---------- | --------------------------------------------- |
| Frontend   | Next.js 16, React 19, TypeScript, Tailwind v4 |
| UI Library | shadcn/ui (new-york style), Lucide icons      |
| State/Data | Apollo Client, GraphQL                        |
| Toasts     | Sonner                                        |
| Theming    | next-themes (light/dark)                      |
| Backend    | NestJS 10, @nestjs/graphql (code-first)       |
| ORM        | Prisma 5 with SQLite                          |
| Auth       | JWT (@nestjs/jwt), bcryptjs                   |
| Validation | class-validator + class-transformer           |

---

## Folder Structure

### Server (`server/`)

```
server/
├── prisma/
│   ├── schema.prisma      # Data models (User, Product)
│   └── seed.ts            # Seed data (demo users + products)
├── src/
│   ├── main.ts            # Bootstrap, CORS, port 4000
│   ├── app.module.ts      # Root module (GraphQL, Auth, Products, Dashboard)
│   ├── prisma/            # PrismaService (singleton DB client)
│   ├── auth/              # Auth module: JWT login/signup, guards, decorators
│   ├── products/          # Products CRUD: resolver, service, DTOs, models
│   └── dashboard/         # Dashboard stats: resolver, service, models
└── dev.txt                # Data-flow explanation
```

### Client (`client/src/`)

```
src/
├── app/                   # Next.js App Router pages
│   ├── layout.tsx         # Root layout (fonts, providers, Toaster)
│   ├── page.tsx           # Landing → redirects based on auth state
│   ├── dashboard/         # Manager-only dashboard page
│   └── products/          # Products list, new, [id]/edit pages
├── components/
│   ├── auth/              # LoginForm, SignUpForm
│   ├── modals/            # Modal, ConfirmationModal (reusable wrappers)
│   ├── skeletons/         # Loading skeletons
│   ├── ui/                # shadcn components (button, dialog, card, etc.)
│   ├── layout/            # Navbar, RoleGuard
│   ├── products/          # ProductCard, ProductForm
│   └── dashboard/         # StatCard
├── graphql/               # GQL query/mutation documents
│   ├── queries/           # products.ts, dashboard.ts
│   └── mutations/         # auth.ts, products.ts
├── providers/             # React context providers
│   ├── AppProviders.tsx   # Composes Theme + Apollo + Auth providers
│   ├── ApolloProvider.tsx # Apollo Client setup with auth header
│   ├── AuthProvider.tsx   # Custom JWT auth context (no Supabase)
│   └── ThemeProvider.tsx  # next-themes wrapper
├── shared/                # Cross-cutting UI: Navbar dropdown, avatar, toggle
├── hooks/                 # Custom hooks (useProducts, useDashboard)
├── constants/             # Roles enum, route paths
├── types/                 # TypeScript interfaces shared across app
├── config/                # Toast helper (showToast)
├── lib/                   # Utilities (cn, apollo-client)
└── dev.txt                # Data-flow explanation
```

---

## Coding Conventions

1. **Files**: PascalCase for components (`ProductCard.tsx`), camelCase for utilities (`apollo-client.ts`).
2. **Exports**: Named exports for providers/hooks, default exports for page/components.
3. **Imports**: Use `@/` path aliases (`@/components/ui/button`).
4. **Components**: "use client" directive only when hooks/interactivity are needed.
5. **Styling**: Tailwind utility classes; use `cn()` for conditional classes.
6. **State**: Apollo Client cache for server data; React context for auth state.
7. **Forms**: Controlled inputs with `useState`; validate before submit.
8. **Toasts**: Use `showToast()` from `@/config/ToastConfig` (wraps Sonner).
9. **Modals**: Use `<Modal>` from `@/components/modals/Modal` for all dialogs.
10. **Error handling**: Try/catch in async handlers; toast on failure.
11. **GraphQL**: Queries in `graphql/queries/`, mutations in `graphql/mutations/`.
12. **Backend resolvers**: Thin resolvers → service methods → Prisma calls.
13. **Guards**: `GqlAuthGuard` for authentication, `RolesGuard` for authorization.

---

## Auth & RBAC

### Roles

- `MANAGER` — Full access: dashboard, all products CRUD, user management.
- `STORE_KEEPER` — Limited access: view products, add/edit products. No dashboard.

### Flow

1. User signs up → password hashed with bcryptjs → stored in Prisma.
2. User logs in → credentials verified → JWT issued (contains `userId`, `email`, `role`).
3. Client stores token in `localStorage` → Apollo Client attaches `Authorization: Bearer <token>`.
4. Server guards verify token on protected queries/mutations.
5. `RolesGuard` checks `@Roles(Role.MANAGER)` decorator against token payload.
6. Client `RoleGuard` component hides UI and redirects unauthorized users.

### Default Seed Users

| Email                  | Password | Role         |
| ---------------------- | -------- | ------------ |
| manager@slooze.com     | password | MANAGER      |
| storekeeper@slooze.com | password | STORE_KEEPER |

---

## GraphQL Schema (Code-First)

### Queries

- `me: User` — Current authenticated user.
- `products: [Product]` — All products.
- `product(id: ID!): Product` — Single product by ID.
- `dashboardStats: DashboardStats` — Aggregated stats (Manager only).

### Mutations

- `login(input: LoginInput!): AuthPayload` — Returns JWT + user.
- `signup(input: SignupInput!): AuthPayload` — Creates user, returns JWT.
- `createProduct(input: CreateProductInput!): Product`
- `updateProduct(id: ID!, input: UpdateProductInput!): Product`
- `deleteProduct(id: ID!): Boolean`

---

## Data Flow

1. **Page loads** → `AppProviders` wraps app in Theme → Apollo → Auth providers.
2. **Auth check** → `AuthProvider` reads token from localStorage, fetches `me` query.
3. **Navigation** → `Navbar` renders links based on user role.
4. **Data fetch** → Page components call custom hooks (`useProducts`, `useDashboard`).
5. **Mutations** → Forms dispatch GraphQL mutations → Apollo cache updates → UI re-renders.
6. **Guards** → `RoleGuard` component wraps protected pages; redirects if unauthorized.

---

## Development Workflow

### Setup

```bash
# Setup Environment Variables (first-time only)
cp server/.env.example server/.env
cp client/.env.local.example client/.env.local

# Server
cd server && npm install && npx prisma generate && npx prisma db push && npm run seed && npm run start:dev
# or: cd server && bun install && bunx prisma generate && bunx prisma db push && bun run seed && bun run start:dev

# Client
cd client && npm install && npm run dev
# or: cd client && bun install && bun run dev
```

### Key Commands

| Command                                       | Description                  |
| --------------------------------------------- | ---------------------------- |
| `npm run start:dev` or `bun run start:dev`    | Start NestJS in watch mode   |
| `npm run dev` or `bun run dev`                | Start Next.js dev server     |
| `npx prisma studio` or `bunx prisma studio`   | Open Prisma database browser |
| `npx prisma db push` or `bunx prisma db push` | Push schema changes to DB    |
| `npm run seed` or `bun run seed`              | Seed database with demo data |

### Environment Variables

Copy the example files on first setup:
- **Server**: `cp server/.env.example server/.env` — Contains `DATABASE_URL`, `JWT_SECRET`, `PORT`
- **Client**: `cp client/.env.local.example client/.env.local` — Contains `NEXT_PUBLIC_GRAPHQL_URL`

Both files are pre-configured for local development (SQLite, localhost:4000).

---

## Component Guidelines

- **Modals**: Always use `<Modal>` wrapper. Never use raw `<Dialog>`.
- **Confirmations**: Use `<ConfirmationModal>` for destructive actions.
- **Buttons**: Use shadcn `<Button>` with appropriate variants.
- **Cards**: Use shadcn `<Card>` for product tiles and stat displays.
- **Inputs**: Use shadcn `<Input>` + `<Label>` for all form fields.
- **Loading**: Use `<Skeleton>` components during data fetches.
- **Theme**: Respect light/dark mode via CSS variables; never hardcode colors.
