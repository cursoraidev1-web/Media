# Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     Client Layer                         │
├──────────────────────┬──────────────────────────────────┤
│   Public Website     │      Admin Dashboard             │
│   (Next.js - 3000)   │      (Next.js - 3001)           │
│   - Homepage         │      - Login/Auth                │
│   - Articles         │      - Article CRUD              │
│   - Categories       │      - AI Features               │
│   - Comments         │      - Comments Moderation       │
│   - Search           │      - Analytics                 │
└──────────────────────┴──────────────────────────────────┘
                          │
                          │ HTTP/REST
                          ▼
┌─────────────────────────────────────────────────────────┐
│                   API Layer (NestJS - 4000)             │
├─────────────────────────────────────────────────────────┤
│  Controllers & Routes                                    │
│  - Auth (JWT)                                           │
│  - Articles CRUD                                        │
│  - Categories/Tags                                      │
│  - Comments                                             │
│  - Media Upload                                         │
│  - Ads Management                                       │
│  - Analytics                                            │
│  - AI Services (Gemini)                                 │
├─────────────────────────────────────────────────────────┤
│  Business Logic (Services)                              │
│  - Authentication & Authorization                       │
│  - Article Management                                   │
│  - AI Integration                                       │
│  - Analytics Processing                                 │
└─────────────────────────────────────────────────────────┘
                          │
                          │ Prisma ORM
                          ▼
┌─────────────────────────────────────────────────────────┐
│              Data Layer (PostgreSQL)                     │
├─────────────────────────────────────────────────────────┤
│  Tables:                                                │
│  - users                                                │
│  - articles                                             │
│  - categories                                           │
│  - tags, article_tags                                   │
│  - comments                                             │
│  - media                                                │
│  - ad_slots, ad_campaigns                               │
│  - analytics_page_views                                 │
│  - ai_requests                                          │
│  - settings                                             │
└─────────────────────────────────────────────────────────┘

External Services:
┌──────────────────┐         ┌──────────────────┐
│  Google Gemini   │         │  Redis (Optional)│
│  AI API          │         │  Cache/Queues    │
└──────────────────┘         └──────────────────┘
```

## Directory Structure

```
nigerian-news-platform/
│
├── apps/
│   ├── web/                    # Public Next.js app
│   │   ├── src/
│   │   │   ├── app/           # App Router pages
│   │   │   ├── components/    # React components
│   │   │   └── lib/           # API client & utils
│   │   ├── public/            # Static assets
│   │   └── package.json
│   │
│   ├── admin/                  # Admin Next.js app
│   │   ├── src/
│   │   │   ├── app/           # App Router pages
│   │   │   ├── components/    # React components
│   │   │   └── lib/           # API client & utils
│   │   └── package.json
│   │
│   └── api/                    # NestJS backend
│       ├── src/
│       │   ├── auth/          # Authentication module
│       │   ├── users/         # Users module
│       │   ├── articles/      # Articles module
│       │   ├── categories/    # Categories module
│       │   ├── tags/          # Tags module
│       │   ├── comments/      # Comments module
│       │   ├── media/         # Media upload module
│       │   ├── ads/           # Ads management module
│       │   ├── analytics/     # Analytics module
│       │   ├── ai/            # AI integration module
│       │   ├── settings/      # Settings module
│       │   ├── health/        # Health check module
│       │   ├── database/      # Prisma service
│       │   ├── app.module.ts  # Root module
│       │   └── main.ts        # Entry point
│       └── package.json
│
├── packages/
│   ├── ui/                     # Shared UI components
│   │   └── src/
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       ├── Badge.tsx
│   │       └── Spinner.tsx
│   │
│   ├── config/                 # Shared types & constants
│   │   └── src/
│   │       ├── types.ts
│   │       └── constants.ts
│   │
│   └── tsconfig/               # Shared TS configs
│       ├── base.json
│       ├── nextjs.json
│       └── nestjs.json
│
├── prisma/
│   ├── schema.prisma          # Database schema
│   ├── migrations/            # Migration history
│   └── seed.ts                # Seed script
│
├── package.json               # Root workspace config
├── pnpm-workspace.yaml        # Workspace definition
├── .eslintrc.js              # ESLint config
├── .prettierrc               # Prettier config
└── README.md                 # Documentation
```

## Data Flow

### Article Creation Flow
```
1. Admin Panel (React)
   └─> ArticleForm component
        └─> AI Features (optional)
             ├─> Suggest Titles
             ├─> Summarize
             ├─> Generate SEO
             └─> Suggest Tags
        └─> Submit article data

2. API Layer (NestJS)
   └─> ArticlesController
        └─> ArticlesService
             ├─> Validate data
             ├─> Calculate reading time
             ├─> Generate slug
             └─> PrismaService
                  └─> Insert to database

3. Database (PostgreSQL)
   └─> articles table
        └─> Return created article

4. Public Site (Next.js)
   └─> Fetch published articles
        └─> Display on homepage/category pages
```

### Authentication Flow
```
1. Admin Login
   └─> POST /auth/login
        └─> AuthService validates credentials
             └─> Return JWT tokens (access + refresh)

2. Protected Requests
   └─> Include Bearer token in Authorization header
        └─> JwtAuthGuard validates token
             └─> RolesGuard checks permissions
                  └─> Allow/Deny access
```

## Tech Stack Details

### Frontend (Web & Admin)
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **State**: React hooks (no global state management)
- **HTTP Client**: Fetch API / Axios
- **Forms**: Native HTML forms

### Backend
- **Framework**: NestJS 10
- **Language**: TypeScript
- **Runtime**: Node.js 18+
- **HTTP**: Express adapter
- **Authentication**: JWT (passport-jwt)
- **Validation**: class-validator
- **Documentation**: Swagger/OpenAPI

### Database
- **DBMS**: PostgreSQL 14+
- **ORM**: Prisma 5
- **Migrations**: Prisma Migrate
- **Schema**: See `prisma/schema.prisma`

### AI Integration
- **Provider**: Google Gemini
- **Model**: gemini-1.5-flash
- **Features**:
  - Title generation
  - Summarization
  - SEO optimization
  - Tag suggestions
  - Content rewriting

## Security Features

1. **Authentication**
   - JWT-based auth with access & refresh tokens
   - Password hashing with argon2
   - HttpOnly cookies (can be configured)

2. **Authorization**
   - Role-based access control (RBAC)
   - Route guards (JwtAuthGuard, RolesGuard)
   - Roles: ADMIN, EDITOR, AUTHOR, MODERATOR

3. **Data Validation**
   - Input validation with class-validator
   - DTO (Data Transfer Objects) for all endpoints
   - SQL injection prevention (Prisma)

4. **Security Headers**
   - Helmet middleware for security headers
   - CORS configuration

## Performance Considerations

1. **Caching** (to be implemented)
   - Redis for API response caching
   - Next.js automatic caching for pages

2. **Database**
   - Indexed fields (slug, status, dates)
   - Efficient queries with Prisma
   - Connection pooling

3. **Frontend**
   - Server-side rendering (SSR) for SEO
   - Static generation for static pages
   - Image optimization with Next.js

4. **API**
   - Pagination for list endpoints
   - Rate limiting (can be added)

## Deployment Architecture

```
Production Setup:

┌─────────────────┐
│   Load Balancer │
└────────┬────────┘
         │
    ┌────┴────┐
    │   CDN   │ (for static assets)
    └────┬────┘
         │
┌────────┴─────────────────────────────────┐
│                                           │
│  ┌──────────────┐      ┌──────────────┐ │
│  │  Next.js App │      │  Next.js App │ │
│  │  (Web)       │      │  (Admin)     │ │
│  │  Vercel/etc  │      │  Vercel/etc  │ │
│  └──────┬───────┘      └──────┬───────┘ │
│         │                     │          │
│         └───────────┬─────────┘          │
│                     │                    │
│             ┌───────▼────────┐           │
│             │  NestJS API    │           │
│             │  (Backend)     │           │
│             └───────┬────────┘           │
│                     │                    │
│        ┌────────────┴───────────┐        │
│        │                        │        │
│  ┌─────▼──────┐        ┌───────▼─────┐  │
│  │ PostgreSQL │        │    Redis    │  │
│  │  (Primary) │        │   (Cache)   │  │
│  └────────────┘        └─────────────┘  │
│                                          │
└──────────────────────────────────────────┘
```

## Scaling Strategies

1. **Horizontal Scaling**
   - Multiple API instances behind load balancer
   - Stateless API design
   - Session storage in Redis

2. **Database Scaling**
   - Read replicas for read-heavy operations
   - Connection pooling
   - Caching frequent queries

3. **Media Storage**
   - Move from local disk to S3/CloudFlare
   - CDN for image delivery
   - Image optimization service

4. **Background Jobs**
   - BullMQ for async tasks (scaffolded)
   - Email sending
   - Report generation
   - Scheduled publishing

## Monitoring & Logging

1. **Application Monitoring**
   - NestJS logging
   - Error tracking (Sentry)
   - Performance monitoring (APM)

2. **Database Monitoring**
   - Prisma query logging
   - Slow query detection
   - Connection pool monitoring

3. **AI Usage Tracking**
   - All requests logged in `ai_requests` table
   - Token usage tracking
   - Cost monitoring
