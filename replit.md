# Web Contact Scraper

## Overview

This is a web contact scraper application that extracts email addresses and phone numbers from websites. Users enter a URL, and the application scrapes the webpage to find contact information, presenting results in a clean, organized interface.

The application follows a system-based design approach inspired by Linear and Notion, prioritizing clarity, efficiency, and data-centric presentation. It's built as a full-stack web application with a React frontend and Express backend, utilizing Python for the actual web scraping functionality.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool

**UI Components**: Shadcn/UI component library with Radix UI primitives
- New York style variant
- Tailwind CSS for styling with custom design tokens
- Component library includes forms, cards, alerts, buttons, and toasts

**State Management**: 
- TanStack Query (React Query) for server state management
- Local component state for UI interactions
- No global state management solution (Redux, Zustand, etc.)

**Routing**: Wouter for client-side routing (lightweight alternative to React Router)

**Design System**:
- Typography: Inter font family for UI, JetBrains Mono for technical data (emails/phone numbers)
- Spacing: Tailwind's spacing scale with units of 2, 4, 6, 8
- Container: Centered layout with max-width of 4xl (896px)
- Color system: HSL-based custom properties supporting light/dark modes
- Border radius: Custom values (9px large, 6px medium, 3px small)

**Key Components**:
- `UrlInputForm`: URL input with validation
- `ResultsSection`: Two-column grid displaying emails and phones
- `ContactCard`: Individual contact display with copy-to-clipboard functionality

### Backend Architecture

**Framework**: Express.js (Node.js) with TypeScript

**API Structure**: REST API with single endpoint
- `POST /api/scrape`: Accepts URL, returns scraped contact data

**Request Flow**:
1. Express receives POST request with URL
2. Validates request using Zod schema
3. Executes Python scraper script via Node.js `child_process.execFile`
4. Python script returns JSON results via stdout
5. Express parses and returns results to client

**Validation**: Zod for runtime type validation and schema definition
- Shared schema between frontend and backend via `@shared` directory

**Session Management**: Configured for PostgreSQL sessions with `connect-pg-simple`
- Session storage ready but authentication not implemented

**Security Measures**:
- Safe argument passing to Python subprocess (using `execFileAsync` instead of shell execution)
- 30-second timeout on scraping operations
- URL validation before processing

### Data Storage

**ORM**: Drizzle ORM configured for PostgreSQL

**Database Provider**: Neon (serverless PostgreSQL)

**Schema Location**: `shared/schema.ts`
- Shared between frontend and backend for type safety
- Currently defines User model and scrape request/response types
- No scraping results persistence (results returned directly without storage)

**Migration Strategy**: Drizzle Kit for schema migrations
- Migrations output to `./migrations` directory
- Push-based workflow with `db:push` command

### Python Scraping Engine

**Libraries**:
- `requests`: HTTP client for fetching webpage content
- `BeautifulSoup4`: HTML parsing and text extraction
- Built-in `re` module: Regex-based pattern matching

**Scraping Process**:
1. Fetch webpage with 10-second timeout
2. Parse HTML with BeautifulSoup
3. Extract all text content
4. Apply regex patterns for emails and phone numbers
5. Deduplicate results using sets
6. Return JSON to stdout

**Patterns**:
- Email: `[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}`
- Phone: `\+?\d{1,3}[-.\s]?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}`

**Error Handling**: Try-catch wrapper returns error messages in JSON format

## External Dependencies

### Third-Party Services

**Neon Database**: Serverless PostgreSQL hosting
- Connection via `@neondatabase/serverless` driver
- DATABASE_URL environment variable required

### Frontend Libraries

**UI Framework**:
- React 18+ with TypeScript
- Vite for development and building

**UI Components**: Full Shadcn/UI installation
- 30+ Radix UI components installed
- Custom theming with CSS variables
- Tailwind CSS v3 for utility styling

**Data Fetching**:
- TanStack Query v5 for async state management
- Custom query client configuration with credentials support

**Form Handling**:
- React Hook Form with `@hookform/resolvers`
- Zod for validation schemas

**Utilities**:
- `class-variance-authority`: Component variant management
- `clsx` + `tailwind-merge`: Conditional className composition
- `date-fns`: Date formatting and manipulation
- `lucide-react`: Icon library

### Backend Libraries

**Core Framework**:
- Express.js for HTTP server
- TypeScript with ES modules

**Database & ORM**:
- Drizzle ORM v0.39+
- `drizzle-zod`: Generate Zod schemas from Drizzle schemas
- `connect-pg-simple`: PostgreSQL session store

**Build Tools**:
- `tsx`: TypeScript execution for development
- `esbuild`: Production bundling
- Vite for frontend build

### Development Tools

**Replit Plugins** (development only):
- `@replit/vite-plugin-runtime-error-modal`: Runtime error overlay
- `@replit/vite-plugin-cartographer`: Code navigation
- `@replit/vite-plugin-dev-banner`: Development banner

**Python Dependencies** (implicit):
- `requests`: HTTP library
- `beautifulsoup4`: HTML parser
- Standard library modules (`re`, `json`, `sys`)

### Font Loading

**Google Fonts**: 
- Inter (weights: 400, 500, 600, 700)
- JetBrains Mono (weights: 400, 500)
- Loaded via preconnect for performance optimization