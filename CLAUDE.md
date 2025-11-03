# Personal Blog & Portfolio Website - Project Specification

## 📋 Quick Reference

This is the main index for the complete project specification. All detailed documentation has been modularized for easier navigation and maintenance.

### Project Overview
A modern, full-featured personal blog and portfolio website inspired by [bunmiadebiyi.com](https://bunmiadebiyi.com). This application enables a content creator to showcase their multifaceted professional identity (author, speaker, coach, podcaster, entrepreneur) while maintaining an active blog presence.

**Tech Stack:** React 18 + Vite, Supabase (PostgreSQL), Tailwind CSS, TipTap Editor

---

## 📚 Documentation Structure

### 🏗️ Architecture
Core architectural decisions and system design.

- **[Tech Stack](./docs/architecture/tech-stack.md)** - Complete technology stack, dependencies, and browser support
- **[Design System](./docs/architecture/design-system.md)** - Colors, typography, spacing, components, accessibility
- **[File Structure](./docs/architecture/file-structure.md)** - Project organization, naming conventions, import patterns

### 🗄️ Database
Database schema, queries, and security policies.

- **[Schema](./docs/database/schema.md)** - Complete PostgreSQL schema with 13 tables and relationships
- **[RLS Policies](./docs/database/rls-policies.md)** - Row Level Security policies for Supabase
- **[Queries](./docs/database/queries.md)** - Common queries and API examples
- **[Storage](./docs/database/storage.md)** - Supabase storage buckets configuration

### ✨ Features
Detailed feature specifications and requirements.

- **[Blog System](./docs/features/blog-system.md)** - Blog listing, single posts, categories, tags, search
- **[Podcast Section](./docs/features/podcast-section.md)** - Episode management, audio player, platform links
- **[Books & Shop](./docs/features/books-shop.md)** - Books showcase and merchandise display
- **[Comments System](./docs/features/comments-system.md)** - Threaded comments with moderation
- **[Newsletter](./docs/features/newsletter.md)** - Subscription management and integration
- **[Admin Dashboard](./docs/features/admin-dashboard.md)** - Complete CMS with stats and management
- **[Homepage](./docs/features/homepage.md)** - Hero, roles, featured posts, about section

### 🎨 Components
Component library specifications and props.

- **[Component Library](./docs/components/component-library.md)** - All reusable components with props and examples
- **[Layout Components](./docs/components/layout.md)** - Header, Footer, Navigation, Container
- **[Form Components](./docs/components/forms.md)** - Input, Select, Textarea, validation
- **[Admin Components](./docs/components/admin.md)** - PostEditor, MediaLibrary, RichTextEditor

### 🚀 Deployment
Deployment guides and configuration.

- **[Deployment Guide](./docs/deployment/deployment-guide.md)** - Vercel and Supabase setup
- **[Environment Variables](./docs/deployment/environment-variables.md)** - Required env vars and configuration
- **[CI/CD](./docs/deployment/cicd.md)** - Continuous integration and deployment

### 📖 Guides
Development guides and workflows.

- **[Setup Guide](./docs/guides/setup.md)** - Initial project setup and installation
- **[Development Workflow](./docs/guides/development-workflow.md)** - Git workflow, code style, commit messages
- **[Testing Strategy](./docs/guides/testing.md)** - Unit, integration, and E2E testing
- **[SEO Guide](./docs/guides/seo.md)** - SEO strategy, meta tags, structured data
- **[Performance](./docs/guides/performance.md)** - Optimization strategies and targets

---

## 🎯 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Git
- Supabase account
- Code editor (VS Code recommended)

### Installation
```bash
# Clone repository
git clone <repository-url>
cd blog-website

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your Supabase credentials

# Run development server
npm run dev
```

### Key Commands
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run format       # Format code with Prettier
```

---

## 📦 Core Features

### Public Website
- ✅ Homepage with hero and professional roles showcase
- ✅ Blog with rich content editor (TipTap)
- ✅ Categories and tags filtering
- ✅ Individual blog post pages with comments
- ✅ Podcast section with audio player
- ✅ Books showcase with purchase links
- ✅ Shop section for merchandise
- ✅ Newsletter subscription
- ✅ Connect/About page
- ✅ Responsive design (mobile-first)
- ✅ SEO optimized with meta tags and structured data
- ✅ Social media integration

### Admin Dashboard
- ✅ Authentication (Supabase Auth)
- ✅ Dashboard with statistics
- ✅ Blog post management (CRUD)
- ✅ Rich text editor with image upload
- ✅ Media library
- ✅ Podcast management
- ✅ Books management
- ✅ Products management
- ✅ Comment moderation
- ✅ Newsletter subscriber management
- ✅ Site settings editor

---

## 🗂️ Database Overview

### 13 Tables
1. **users** - Admin users
2. **blog_posts** - Blog content (JSONB for rich text)
3. **categories** - Post categories
4. **tags** - Post tags
5. **post_categories** - Many-to-many junction
6. **post_tags** - Many-to-many junction
7. **podcasts** - Podcast episodes
8. **books** - Published books
9. **products** - Shop items
10. **newsletter_subscribers** - Email list
11. **comments** - Threaded comments
12. **site_settings** - Key-value config
13. **media_library** - Uploaded files metadata

### 4 Storage Buckets
- **media** - Blog images and general media (10MB limit)
- **podcasts** - Audio files (500MB limit)
- **books** - Book cover images (5MB limit)
- **products** - Product images (5MB limit)

See [Database Schema](./docs/database/schema.md) for complete details.

---

## 🎨 Design System

### Colors
- **Primary:** #570021 (Deep burgundy)
- **Background:** #f5f2f2 (Cream)
- **Accent:** #ff6666 (Coral)

### Typography
- **Body:** Inter, Helvetica Neue, sans-serif
- **Headings:** Plus Jakarta Sans, Inter, sans-serif

### Responsive Breakpoints
- **sm:** 640px (Mobile)
- **md:** 768px (Tablet)
- **lg:** 1024px (Laptop)
- **xl:** 1280px (Desktop)
- **2xl:** 1536px (Large Desktop)

See [Design System](./docs/architecture/design-system.md) for complete specifications.

---

## 🔐 Security & Access Control

### Row Level Security (RLS)
- Public: Can read published posts, approved comments, products, books
- Authenticated: Full CRUD access to all resources
- All tables protected with RLS policies
- Storage buckets with public read, authenticated write

See [RLS Policies](./docs/database/rls-policies.md) for details.

---

## 📊 Success Metrics

### Performance
- Lighthouse score > 90 (all categories)
- First Contentful Paint < 1.5s
- Largest Contentful Paint < 2.5s
- Time to Interactive < 3.5s
- Bundle size < 200KB

### SEO
- All pages indexed by Google
- Rich results in search
- Mobile-friendly
- Structured data implementation

### User Engagement
- Average session duration > 2 minutes
- Bounce rate < 60%
- Newsletter subscription rate > 2%

---

## 🛠️ Development

### Code Style
- ESLint + Prettier
- Airbnb style guide
- 2 spaces indentation
- Single quotes for strings
- Trailing commas

### Git Workflow
- **main** - Production branch
- **develop** - Staging branch
- **feature/** - Feature branches
- **hotfix/** - Hotfix branches

### Commit Format
```
type(scope): description

Example: feat(blog): add category filter to blog listing
```

**Types:** feat, fix, docs, style, refactor, test, chore

---

## 📝 Documentation Maintenance

### Adding New Documentation
1. Create markdown file in appropriate `docs/` subdirectory
2. Add link to this index file
3. Follow existing documentation patterns
4. Include code examples where relevant
5. Keep each file focused on a single topic

### Documentation Standards
- Use clear headings (H1 for title, H2 for sections)
- Include code blocks with syntax highlighting
- Add links to related documentation
- Keep files under 500 lines when possible
- Update index when adding new files

---

## 🤝 Contributing

See [Development Workflow](./docs/guides/development-workflow.md) for contribution guidelines.

---

## 📞 Support

### Resources
- **Setup Issues:** See [Setup Guide](./docs/guides/setup.md)
- **Database Questions:** See [Database Documentation](./docs/database/schema.md)
- **Component Usage:** See [Component Library](./docs/components/component-library.md)
- **Deployment Help:** See [Deployment Guide](./docs/deployment/deployment-guide.md)

---

## 🗺️ Project Roadmap

### Phase 1: Foundation (Current)
- ✅ Complete documentation
- 🔄 Project setup and configuration
- 🔄 Database schema and RLS policies
- 🔄 Core components library
- 🔄 Authentication system

### Phase 2: Core Features
- ⏳ Blog system (listing, single post, CRUD)
- ⏳ Admin dashboard
- ⏳ Rich text editor integration
- ⏳ Media library
- ⏳ Comments system
- ⏳ Newsletter integration

### Phase 3: Extended Features
- ⏳ Podcast section
- ⏳ Books showcase
- ⏳ Shop section
- ⏳ Homepage customization
- ⏳ Site settings

### Phase 4: Polish & Launch
- ⏳ SEO optimization
- ⏳ Performance optimization
- ⏳ Accessibility audit
- ⏳ Testing (unit, integration, E2E)
- ⏳ Deployment
- ⏳ Documentation finalization

### Future Enhancements
- Search functionality with full-text search
- Multi-author support
- Post series/collections
- Email newsletter sending
- Analytics dashboard
- User accounts for commenters
- Social login
- Memberships/subscriptions

---

## 📄 License

[Specify license here]

---

## 🙏 Acknowledgments

- Inspired by [bunmiadebiyi.com](https://bunmiadebiyi.com)
- Built with React, Supabase, and Tailwind CSS
- Documentation following modular best practices

---

**Last Updated:** 2025-01-17
**Version:** 1.0.0
**Documentation Status:** ✅ Complete and modularized
