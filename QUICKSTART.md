# Quick Start Guide

## 🚀 Get Up and Running in 5 Minutes

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Setup PostgreSQL Database

Make sure PostgreSQL is running, then create a database:

```bash
createdb nigerian_news
# or use your PostgreSQL client
```

### 3. Configure Environment Variables

**Backend API** (`apps/api/.env`):
```bash
cp apps/api/.env.example apps/api/.env
```

Edit `apps/api/.env` and update:
- `DATABASE_URL` with your PostgreSQL connection string
- `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET` (use strong random strings)
- `GEMINI_API_KEY` (get from https://makersuite.google.com/app/apikey)

**Frontend Apps**:
```bash
cp apps/web/.env.example apps/web/.env.local
cp apps/admin/.env.example apps/admin/.env.local
```

### 4. Setup Database Schema

```bash
# Generate Prisma client
pnpm prisma:generate

# Run migrations
pnpm prisma:migrate

# Seed initial data (categories, admin user, etc.)
pnpm prisma:seed
```

### 5. Start Development Servers

```bash
pnpm dev
```

This will start:
- **Backend API** on http://localhost:4000
- **Public Site** on http://localhost:3000
- **Admin Panel** on http://localhost:3001

### 6. Login to Admin Panel

Go to http://localhost:3001/login and use:
- **Email**: `admin@example.com`
- **Password**: `admin123`

(Change these credentials after first login!)

### 7. Create Your First Article

1. Navigate to **Articles** → **New Article**
2. Fill in the title and body
3. Try the AI features:
   - Click "AI Suggest" for title suggestions
   - Click "AI Summarize" for auto-generated excerpt
   - Click "AI Generate SEO" for SEO metadata
4. Select a category
5. Click "Create Article"
6. Click "Publish Now" to make it live

### 8. View Your Article

Go to http://localhost:3000 to see your article on the public site!

## 📚 Next Steps

- **Add more users**: Go to Users section in admin panel
- **Create categories**: Customize categories in Categories section
- **Upload media**: Use Media section (currently placeholder)
- **Moderate comments**: Check Comments section
- **View analytics**: Dashboard shows stats and trends

## 🔧 Useful Commands

```bash
# View database in GUI
pnpm prisma:studio

# Run only backend
pnpm dev:api

# Run only frontend
pnpm dev:web

# Format code
pnpm format

# Check linting
pnpm lint
```

## 🐛 Troubleshooting

**Issue**: `pnpm: command not found`
- **Fix**: Install pnpm: `npm install -g pnpm`

**Issue**: Database connection error
- **Fix**: Ensure PostgreSQL is running and DATABASE_URL is correct

**Issue**: AI features not working
- **Fix**: Check GEMINI_API_KEY is set in `apps/api/.env`

**Issue**: Port already in use
- **Fix**: Stop other apps on ports 3000, 3001, or 4000

## 📖 Documentation

- Full documentation: See `README.md`
- API documentation: http://localhost:4000/api/docs
- Prisma schema: `prisma/schema.prisma`

## 🎉 You're Ready!

Your Nigerian news platform is now running. Start creating content and exploring the AI-powered features!
