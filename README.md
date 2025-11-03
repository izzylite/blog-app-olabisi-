# Personal Blog & Portfolio Website

A modern, full-featured personal blog and portfolio website built with React and Supabase. Inspired by [bunmiadebiyi.com](https://bunmiadebiyi.com).

## ✨ Features

- 📝 **Rich Blog System** - Full-featured blog with TipTap rich text editor
- 🎙️ **Podcast Section** - Host and manage podcast episodes with built-in audio player
- 📚 **Books Showcase** - Display published books with purchase links
- 🛍️ **Shop Section** - Merchandise and product catalog
- 💬 **Comments System** - Threaded comments with moderation
- 📧 **Newsletter** - Email subscription management
- 👤 **Admin Dashboard** - Complete CMS for content management
- 🎨 **Beautiful Design** - Burgundy and cream color scheme, fully responsive
- 🔒 **Secure** - Row Level Security with Supabase
- ⚡ **Fast** - Optimized for performance with Vite

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Git
- [Supabase account](https://supabase.com) (free tier available)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd blog-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   - Create a new project on [supabase.com](https://supabase.com)
   - Run the SQL migrations from `docs/database/schema.md`
   - Enable Row Level Security policies from `docs/database/rls-policies.md`
   - Create storage buckets: `media`, `podcasts`, `books`, `products`

4. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` with your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   VITE_SITE_URL=http://localhost:5173
   VITE_SITE_NAME=Your Name
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📖 Documentation

Complete documentation is available in the `docs/` directory:

- **[CLAUDE.md](./CLAUDE.md)** - Main documentation index
- **[Architecture](./docs/architecture/)** - Tech stack, design system, file structure
- **[Database](./docs/database/)** - Schema, queries, RLS policies, storage
- **[Features](./docs/features/)** - Detailed feature specifications
- **[Components](./docs/components/)** - Component library documentation
- **[Deployment](./docs/deployment/)** - Deployment guides
- **[Guides](./docs/guides/)** - Development workflows and best practices

## 🛠️ Tech Stack

- **Frontend:** React 18, Vite, React Router
- **Styling:** Tailwind CSS
- **Backend:** Supabase (PostgreSQL, Auth, Storage)
- **Rich Text:** TipTap
- **Forms:** React Hook Form + Zod

## 📦 Available Scripts

```bash
npm run dev         # Start development server
npm run build       # Build for production
npm run preview     # Preview production build
npm run lint        # Run ESLint
npm run format      # Format code with Prettier
```

## 📁 Project Structure

```
blog-website/
├── docs/              # Documentation
│   ├── architecture/  # Tech stack, design system
│   ├── database/      # Schema, queries, policies
│   ├── features/      # Feature specifications
│   ├── components/    # Component docs
│   ├── deployment/    # Deployment guides
│   └── guides/        # Development guides
├── src/
│   ├── components/    # React components
│   ├── pages/         # Page components
│   ├── hooks/         # Custom hooks
│   ├── services/      # API services
│   └── styles/        # Global styles
├── public/            # Static assets
└── CLAUDE.md          # Main documentation index
```

## 🎨 Design System

### Colors
- Primary: `#570021` (Deep burgundy)
- Background: `#f5f2f2` (Cream)
- Accent: `#ff6666` (Coral)

### Typography
- Body: Inter, Helvetica Neue, sans-serif
- Headings: Plus Jakarta Sans, Inter, sans-serif

See [Design System](./docs/architecture/design-system.md) for complete specifications.

## 🗄️ Database

The application uses Supabase (PostgreSQL) with 13 tables:

- `users` - Admin users
- `blog_posts` - Blog content
- `categories` & `tags` - Post taxonomy
- `podcasts` - Podcast episodes
- `books` - Published books
- `products` - Shop items
- `comments` - Post comments
- `newsletter_subscribers` - Email list
- `site_settings` - Configuration
- `media_library` - Uploaded files

See [Database Schema](./docs/database/schema.md) for details.

## 🔐 Authentication

Admin authentication is handled by Supabase Auth:

- Login page at `/admin/login`
- All `/admin/*` routes are protected
- Row Level Security on all tables
- Session management with auto-refresh

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project to Vercel
3. Set environment variables
4. Deploy!

See [Deployment Guide](./docs/deployment/deployment-guide.md) for detailed instructions.

## 📊 Success Metrics

- Lighthouse Score: > 90 (all categories)
- First Contentful Paint: < 1.5s
- Bundle Size: < 200KB initial load

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

See [Development Workflow](./docs/guides/development-workflow.md) for guidelines.

## 📝 License

[Specify your license here]

## 🙏 Acknowledgments

- Inspired by [bunmiadebiyi.com](https://bunmiadebiyi.com)
- Built with [React](https://react.dev/), [Supabase](https://supabase.com), and [Tailwind CSS](https://tailwindcss.com)

## 📞 Support

For questions and support:

- Check the [documentation](./CLAUDE.md)
- Open an [issue](../../issues)
- See [Setup Guide](./docs/guides/setup.md) for troubleshooting

---

**Status:** 🚧 In Development
**Version:** 1.0.0
**Last Updated:** 2025-01-17
