# vanaaAI technologies Website

## Overview

vanaaAI technologies is a professional software company website built as a full-stack React application. The site showcases services including custom app development, web design, and AI chatbot solutions. It features a modern, responsive design inspired by companies like Stripe, Vercel, and Linear with clean typography, strategic photography, and subtle animations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom design tokens defined in CSS variables (light/dark mode support)
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **State Management**: TanStack React Query for server state and data fetching
- **Forms**: React Hook Form with Zod validation
- **Animations**: Framer Motion for scroll-based animations and transitions

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript with ESM modules
- **API Design**: RESTful endpoints prefixed with `/api/`
- **Build System**: Vite for frontend, esbuild for server bundling

### Data Layer
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema Validation**: Zod schemas shared between client and server (in `shared/schema.ts`)
- **Current Storage**: In-memory storage implementation (`MemStorage`) - production should use PostgreSQL via Drizzle

### Project Structure
```
├── client/           # React frontend application
│   └── src/
│       ├── components/ui/  # shadcn/ui components
│       ├── pages/          # Page components
│       ├── hooks/          # Custom React hooks
│       └── lib/            # Utilities and query client
├── server/           # Express backend
│   ├── index.ts      # Server entry point
│   ├── routes.ts     # API route definitions
│   ├── storage.ts    # Data access layer
│   └── vite.ts       # Vite dev server integration
├── shared/           # Shared code between client/server
│   └── schema.ts     # Database schemas and Zod validators
└── migrations/       # Drizzle database migrations
```

### Key Design Decisions
1. **Monorepo structure**: Client and server colocated with shared schema definitions for type safety across the stack
2. **Component-first UI**: All UI primitives from shadcn/ui for consistent styling and accessibility
3. **API abstraction**: `apiRequest` helper centralizes fetch calls with error handling
4. **Storage interface**: `IStorage` interface allows swapping between memory storage (dev) and database storage (prod)

## External Dependencies

### Core Services
- **PostgreSQL**: Database (requires `DATABASE_URL` environment variable)
- **Drizzle Kit**: Database migration tooling via `npm run db:push`

### Third-Party Libraries
- **Radix UI**: Accessible component primitives for dialogs, dropdowns, forms, etc.
- **Framer Motion**: Animation library for scroll effects and transitions
- **Lucide React**: Icon library
- **date-fns**: Date formatting utilities

### Development Tools
- **Vite**: Development server with HMR
- **tsx**: TypeScript execution for server
- **Replit plugins**: Runtime error overlay, cartographer, and dev banner (Replit environment only)

### Bundled for Production
The build script (`script/build.ts`) bundles specific dependencies to reduce cold start times, including: express, drizzle-orm, zod, and other server-side packages listed in the allowlist.