# 3 Peat Limited - AI Consultancy Website

## Overview

This is a modern, full-stack web application for 3 Peat Limited, an AI consultancy specializing in making Small and Medium Enterprises (SMEs) "AI-Ready". The application is built with React/TypeScript on the frontend, Express.js on the backend, and uses PostgreSQL with Drizzle ORM for data management.

## Recent Changes (January 21, 2025)

✓ Created comprehensive Client Portal system with React-based architecture
✓ Added secure authentication with session management and automatic expiration
✓ Implemented protected dashboard displaying client-specific resources and documents
✓ Added portal login link to main site navigation (desktop and mobile)
✓ Created dedicated database schema for portal clients, resources, and sessions
✓ Configured separate portal routing that bypasses main site header/footer for clean portal UX
✓ Built complete Admin Panel for managing client accounts and resources
✓ Added admin authentication with hardcoded password protection (admin123!)
✓ Implemented client management with create, edit, and delete functionality
✓ Added resource management system for each client account
→ Ready for deployment with demo portal (demo/password123) and admin access (/admin)

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **Styling**: Tailwind CSS with shadcn/ui component library
- **State Management**: TanStack Query for server state management
- **Forms**: React Hook Form with Zod validation
- **Build Tool**: Vite for development and production builds

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Validation**: Zod schemas for type-safe data validation
- **Session Management**: Built-in session handling
- **API Design**: RESTful endpoints with proper error handling

### UI Design System
- **Design Language**: Professional, trustworthy, and action-oriented
- **Color Palette**: 
  - Primary: Deep professional blue (#0A2342) - for headings, footers, and key structural elements
  - Secondary: Clean light grey (#F4F6F8) - for section backgrounds to create visual separation
  - Accent: Vibrant green (#2CA58D) - for all buttons and interactive links to draw the eye and encourage action
  - Text: Dark readable grey (#333333) - for body copy for maximum readability
- **Typography**: Montserrat for headings (modern, sans-serif conveying stability), Open Sans for body text (clean, readable)
- **Imagery**: Human-centric authentic photography focusing on diverse teams, collaboration, avoiding generic AI imagery
- **Component Library**: shadcn/ui with Radix UI primitives

## Key Components

### Pages Structure
- **Home**: Hero section with value propositions and case study video
- **Services**: Comprehensive service offerings and packages
- **About**: Team information, company values, and statistics
- **Resources**: Blog/articles with newsletter subscription
- **Contact**: Contact form with service selection
- **Privacy**: Privacy policy and data handling information
- **AI Readiness**: Interactive quiz to assess AI readiness with lead capture
- **AI ROI Calculator**: Multi-step calculator to estimate ROI from AI implementation with lead capture
- **Client Portal Login**: Secure authentication for client access
- **Client Portal Dashboard**: Protected resource access for authenticated clients
- **Admin Panel**: Comprehensive client management system for administrators

### Shared Components
- **Header**: Sticky navigation with responsive mobile menu
- **Footer**: Contact information, links, and social media
- **Forms**: Contact form and newsletter subscription with validation

### Database Schema
- **users**: User authentication (future expansion)
- **contact_inquiries**: Contact form submissions with service tracking
- **newsletter_subscriptions**: Email subscription management
- **quiz_results**: AI readiness quiz results with lead capture and scoring
- **portal_clients**: Client portal user accounts with authentication credentials
- **portal_resources**: Client-specific resources and documents
- **portal_sessions**: Session management for client portal authentication

## Data Flow

### Contact Form Flow
1. User fills out contact form with personal details and service selection
2. Frontend validates data using Zod schema
3. Data sent to `/api/contact` endpoint
4. Backend validates and stores in PostgreSQL
5. Success/error response sent back to frontend
6. User feedback displayed via toast notifications

### Newsletter Subscription Flow
1. User enters email address
2. Frontend validation ensures proper email format
3. Data sent to `/api/newsletter` endpoint
4. Backend checks for duplicates and stores subscription
5. Confirmation message displayed to user

### AI Readiness Quiz Flow
1. User starts quiz and answers 24 questions across 6 dimensions
2. Frontend calculates weighted scores and readiness level
3. User provides contact information for lead capture
4. Quiz results and lead data sent to `/api/quiz-result` endpoint
5. Backend validates and stores comprehensive quiz results
6. Personalized results displayed with action recommendations

### Client Portal Flow
1. Client accesses portal login via `/portal/login` route or header navigation
2. Credentials validated against `portal_clients` table via `/api/portal/login`
3. Session created with unique ID and expiration timestamp
4. Client redirected to `/portal` dashboard with session stored locally
5. Dashboard fetches client data and resources via `/api/portal/data`
6. Resources displayed with secure links for document access
7. Session management handles automatic logout and expired session cleanup

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: PostgreSQL serverless driver
- **drizzle-orm**: Type-safe ORM for database operations
- **@tanstack/react-query**: Server state management
- **@hookform/resolvers**: Form validation integration
- **wouter**: Lightweight React routing
- **zod**: Runtime type validation

### UI Dependencies
- **@radix-ui/***: Accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **lucide-react**: Icon library
- **class-variance-authority**: Utility for component variants

### Development Dependencies
- **vite**: Build tool and development server
- **typescript**: Type checking and development
- **tsx**: TypeScript execution for development

## Deployment Strategy

### Build Process
1. **Frontend Build**: Vite compiles React app to static assets
2. **Backend Build**: esbuild bundles Express server for production
3. **Database**: Drizzle migrations applied via `db:push` command

### Environment Configuration
- **Development**: `npm run dev` - runs with tsx and Vite dev server
- **Production**: `npm run build && npm start` - builds and runs compiled assets
- **Database**: Requires `DATABASE_URL` environment variable

### File Structure
```
├── client/          # React frontend
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Route components
│   │   ├── hooks/       # Custom React hooks
│   │   └── lib/         # Utilities and configurations
├── server/          # Express backend
│   ├── routes.ts    # API route definitions
│   ├── storage.ts   # Database operations
│   └── vite.ts      # Development server setup
├── shared/          # Shared TypeScript types and schemas
└── migrations/      # Database migration files
```

## Deployment

### Custom Domain Setup
- **Domain**: 3peat.ai
- **Deployment Target**: Replit Autoscale
- **Build Command**: `npm run build`
- **Start Command**: `npm run start`
- **Port**: 5000 (mapped to external port 80)

### Domain Configuration Steps
1. Purchase and configure 3peat.ai domain
2. Configure DNS settings to point to Replit deployment
3. Deploy project through Replit interface
4. Configure custom domain in Replit deployment settings

## Changelog

```
Changelog:
- June 30, 2025. Initial setup
- January 8, 2025. Removed Approach page completely from site navigation and routing
- January 8, 2025. Added AI Readiness Quiz page with weighted scoring system, lead capture, and comprehensive assessment across 6 dimensions
- January 8, 2025. Added AI ROI Calculator page with multi-step form, financial calculations, and lead capture functionality
- January 10, 2025. Added Industries page with interactive industry selector, animated statistics, and dynamic content sections
- January 10, 2025. Implemented animated statistics counters using intersection observer for performance optimization
- January 10, 2025. Added dynamic content sections that change based on industry selection, including automation areas and readiness factors
- January 10, 2025. Implemented comprehensive SEO optimization for Industries page including dynamic meta tags, schema markup, FAQ section, and internal linking
- January 10, 2025. Updated global background color to #37045e (deep purple) across all pages for consistent branding
- January 14, 2025. Configured deployment for custom domain 3peat.ai with proper build and start commands
- January 14, 2025. Hidden Contact Us button from homepage only while keeping it visible on all other pages
- January 14, 2025. Added scroll-to-top functionality for "Explore All Services" button navigation
- January 15, 2025. Added Google Analytics tracking (G-9FZTXLWWE3) across all pages with automatic page view tracking
- January 15, 2025. Fixed mobile responsiveness issues with proposal modal forms and service buttons
- January 15, 2025. Changed all background colors from purple (#37045e) to black across entire website including headers, footers, and all pages
```

## User Preferences

```
Preferred communication style: Simple, everyday language.
```