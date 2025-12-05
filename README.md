# Nigerian News Platform

A modern, full-stack Nigerian news platform similar to PunchNG and Premium Times, featuring an AI-powered admin/editorial workflow using Google Gemini.

## 🏗️ Architecture

This is a **monorepo** built with:

- **Frontend (Public)**: Next.js 15, TypeScript, App Router, TailwindCSS
- **Frontend (Admin)**: Next.js 15, TypeScript, App Router, TailwindCSS  
- **Backend API**: NestJS 10, TypeScript, Express
- **Database**: PostgreSQL with Prisma ORM
- **AI**: Google Gemini API integration
- **Package Manager**: pnpm with workspaces

## 📁 Project Structure

```
.
├── apps/
│   ├── web/          # Public-facing news website (port 3000)
│   ├── admin/        # Admin/Editorial dashboard (port 3001)
│   └── api/          # NestJS backend API (port 4000)
├── packages/
│   ├── ui/           # Shared React UI components
│   ├── config/       # Shared TypeScript types and constants
│   └── tsconfig/     # Shared TypeScript configurations
├── prisma/
│   └── schema.prisma # Database schema
└── package.json      # Root workspace configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm 8+
- PostgreSQL 14+
- Redis (optional, for caching/queues)

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Setup Environment Variables

Create `.env` files in each app:

**`apps/api/.env`**:
```env
DATABASE_URL=postgresql://postgres:password@localhost:5432/nigerian_news
JWT_ACCESS_SECRET=your-access-secret-change-in-production
JWT_REFRESH_SECRET=your-refresh-secret-change-in-production
GEMINI_API_KEY=your-gemini-api-key
REDIS_URL=redis://localhost:6379
PORT=4000
NODE_ENV=development
```

**`apps/web/.env.local`**:
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/api/v1
```

**`apps/admin/.env.local`**:
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/api/v1
```

### 3. Setup Database

```bash
# Generate Prisma client
pnpm prisma:generate

# Run migrations
pnpm prisma:migrate

# (Optional) Seed database
# You can create a seed script in prisma/seed.ts
```

### 4. Create Initial Admin User

You'll need to create an admin user directly in the database or via a seed script:

```sql
INSERT INTO users (id, name, email, "passwordHash", role, status)
VALUES (
  'admin-id',
  'Admin User',
  'admin@example.com',
  -- Use argon2 to hash 'password123' or your desired password
  '$argon2id$v=19$m=65536,t=3,p=4$...',
  'ADMIN',
  'ACTIVE'
);
```

Or use the NestJS CLI/script to hash passwords with argon2.

### 5. Run Development Servers

```bash
# Run all apps concurrently
pnpm dev

# Or run individually:
pnpm dev:api      # Backend API
pnpm dev:web      # Public website
pnpm dev:admin    # Admin panel
```

The applications will be available at:
- **Public Site**: http://localhost:3000
- **Admin Panel**: http://localhost:3001
- **API**: http://localhost:4000/api/v1
- **API Docs**: http://localhost:4000/api/docs

## 📚 Features

### Public Website
- **Homepage** with featured articles, latest news, and category sections
- **Article pages** with full content, comments, and related articles
- **Category pages** for browsing by topic
- **Search** functionality
- **Investigations** section for in-depth reporting
- **Comment system** (pending moderation)
- **Responsive design** with TailwindCSS

### Admin Panel
- **Dashboard** with analytics and quick stats
- **Article management**:
  - Create, edit, delete articles
  - Draft, review, publish, schedule workflows
  - Rich text editor (currently textarea, can integrate a WYSIWYG)
  - Category and tag assignment
  - SEO metadata
- **AI-Powered Features** (via Google Gemini):
  - AI title suggestions
  - Auto-summarization
  - SEO meta generation
  - Tag suggestions
  - Content rewriting (tone adjustment)
- **Comment moderation** (approve/reject)
- **Media library** (scaffold ready)
- **User management** (admin only)
- **Settings** management

### Backend API
- **RESTful API** with comprehensive endpoints
- **JWT authentication** with refresh tokens
- **Role-based access control** (ADMIN, EDITOR, AUTHOR, MODERATOR)
- **Prisma ORM** for type-safe database access
- **OpenAPI/Swagger documentation** at `/api/docs`
- **AI integration** with Google Gemini API
- **Analytics tracking** (page views, article stats)
- **Ad campaign management**
- **Modular architecture** (NestJS modules)

## 🛠️ Development

### Database Management

```bash
# Generate Prisma Client after schema changes
pnpm prisma:generate

# Create a new migration
pnpm prisma:migrate

# Open Prisma Studio (DB GUI)
pnpm prisma:studio
```

### Linting and Formatting

```bash
# Lint all packages
pnpm lint

# Format code
pnpm format
```

### Building for Production

```bash
# Build all apps
pnpm build

# Build individually
pnpm build:api
pnpm build:web
pnpm build:admin
```

## 🗄️ Database Schema

Key models:
- **User**: Staff users (admins, editors, authors, moderators)
- **Article**: News articles with full content, metadata, and status
- **Category**: Hierarchical categories (Politics, Business, Sports, etc.)
- **Tag**: Article tags
- **Comment**: User comments with moderation status
- **Media**: Uploaded files
- **AdSlot & AdCampaign**: Advertisement management
- **AnalyticsPageView**: Page view tracking
- **AIRequest**: AI API usage logging
- **Setting**: Site-wide settings

See `prisma/schema.prisma` for full schema.

## 🤖 AI Features

The platform integrates Google Gemini for:

1. **Title Suggestions**: Generate 7 engaging headlines from article body
2. **Summarization**: Create concise summaries (customizable word count)
3. **SEO Generation**: Auto-generate SEO title, description, and keywords
4. **Tag Suggestions**: Suggest relevant tags based on content
5. **Content Rewriting**: Adjust tone (shorter, clearer, more formal)

All AI requests are logged in the database for monitoring and analytics.

## 🔐 Authentication & Authorization

- Admin staff login via email/password
- JWT-based authentication (access + refresh tokens)
- Role-based permissions:
  - **ADMIN**: Full access
  - **EDITOR**: Manage articles, approve comments
  - **AUTHOR**: Create and edit own articles
  - **MODERATOR**: Moderate comments

## 📝 API Endpoints

### Public
- `GET /articles` - List published articles
- `GET /articles/:slug` - Get article by slug
- `GET /categories/:slug/articles` - Articles by category
- `GET /categories` - List categories
- `GET /tags` - List tags
- `POST /articles/:id/comments` - Submit comment

### Admin (Protected)
- `GET /admin/articles` - List all articles
- `POST /admin/articles` - Create article
- `PUT /admin/articles/:id` - Update article
- `POST /admin/articles/:id/publish` - Publish article
- `GET /admin/comments` - List comments
- `POST /admin/comments/:id/approve` - Approve comment
- `POST /admin/ai/suggest-title` - AI title suggestions
- `POST /admin/ai/summarize` - AI summarization
- `POST /admin/ai/generate-seo` - AI SEO generation

Full API documentation available at `/api/docs` when running in development.

## 🎨 Styling

Both frontend apps use **TailwindCSS** with a custom theme focused on:
- Clean, newspaper-style layouts
- Responsive design (mobile-first)
- Accessible color contrast
- Professional typography

## 🧪 Testing

Testing setup is scaffolded but not fully implemented. To add:

```bash
# API tests (Jest)
cd apps/api && pnpm test

# Frontend tests (Jest + React Testing Library)
cd apps/web && pnpm test
```

## 📦 Deployment

### Backend (NestJS)
- Build: `pnpm build:api`
- Start: `cd apps/api && pnpm start:prod`
- Deploy to: Heroku, Railway, DigitalOcean, AWS, etc.
- Ensure PostgreSQL and Redis are provisioned

### Frontend (Next.js)
- Build: `pnpm build:web && pnpm build:admin`
- Deploy to: Vercel, Netlify, or self-host
- Set environment variables in deployment platform

### Database
- Use managed PostgreSQL (e.g., Supabase, Railway, AWS RDS)
- Run migrations: `pnpm prisma:migrate deploy`

## 🔧 Configuration

### Gemini API Key
Get your API key from [Google AI Studio](https://makersuite.google.com/app/apikey) and add it to `apps/api/.env`:

```env
GEMINI_API_KEY=your-key-here
```

### Redis (Optional)
For production caching and queues, configure Redis:

```env
REDIS_URL=redis://your-redis-url
```

## 📖 Documentation

- **API Docs**: http://localhost:4000/api/docs (Swagger)
- **Prisma Schema**: `prisma/schema.prisma`
- **Shared Types**: `packages/config/src/types.ts`

## 🤝 Contributing

This is a complete starter template. To customize:

1. Update branding in `apps/web/src/components/layout/SiteHeader.tsx`
2. Customize categories in seed data
3. Add your own styling/theme in TailwindCSS configs
4. Extend API with additional modules as needed

## 📄 License

MIT License - feel free to use this for your own projects!

## 🐛 Known Limitations

- Media upload uses local disk (not S3) - implement S3 integration for production
- Rich text editor is basic textarea - integrate TipTap, Slate, or similar
- Analytics are basic - consider Google Analytics or Mixpanel for advanced tracking
- No real-time features - add WebSockets for live updates if needed
- Email notifications not implemented - add SendGrid/Mailgun for alerts
- No caching layer - implement Redis caching for better performance

## 🙏 Credits

Built with:
- [Next.js](https://nextjs.org/)
- [NestJS](https://nestjs.com/)
- [Prisma](https://www.prisma.io/)
- [TailwindCSS](https://tailwindcss.com/)
- [Google Gemini](https://ai.google.dev/)

---

**Happy coding! 🚀📰**
