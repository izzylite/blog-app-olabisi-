# Documentation Index

Complete index of all documentation files in this project.

## 📚 How to Use This Documentation

This documentation is **modularized** for easier navigation and maintenance. Each topic has its own focused file. Start with [CLAUDE.md](../CLAUDE.md) for the main overview, then dive into specific topics as needed.

---

## 🏗️ Architecture Documentation

### [Tech Stack](./architecture/tech-stack.md)
Complete list of technologies, frameworks, and dependencies used in the project.
- Frontend stack (React, Vite, Router)
- Styling (Tailwind CSS)
- Backend (Supabase)
- Development tools
- Performance targets

### [Design System](./architecture/design-system.md)
Visual design specifications and UI patterns.
- Color palette (burgundy, cream, coral)
- Typography (Inter, Plus Jakarta Sans)
- Spacing system
- Border radius and shadows
- Responsive breakpoints
- Component patterns
- Accessibility guidelines

### [File Structure](./architecture/file-structure.md)
Project organization and naming conventions.
- Complete directory tree
- File naming patterns
- Import conventions
- Directory responsibilities

---

## 🗄️ Database Documentation

### [Schema](./database/schema.md)
Complete PostgreSQL database schema.
- 13 table definitions with SQL
- Field descriptions
- Indexes and constraints
- Entity relationships
- Data types
- Migration files

**Tables:**
- users, blog_posts, categories, tags
- post_categories, post_tags (junctions)
- podcasts, books, products
- newsletter_subscribers, comments
- site_settings, media_library

### [RLS Policies](./database/rls-policies.md)
Row Level Security policies for Supabase.
- Policies for all tables
- Storage bucket policies
- Public vs authenticated access
- Testing guidelines
- Security best practices

### [Queries](./database/queries.md) *(To be created)*
Common database queries and examples.
- Public queries (no auth)
- Admin queries (authenticated)
- Complex queries with joins
- Performance optimization

### [Storage](./database/storage.md) *(To be created)*
Supabase storage bucket configuration.
- 4 buckets: media, podcasts, books, products
- Size limits and MIME types
- Upload/download examples
- URL generation

---

## ✨ Features Documentation

### [Blog System](./features/blog-system.md) *(To be created)*
Complete blog functionality specification.
- Blog listing page (grid, filters, pagination)
- Single post page (content, comments, related)
- Categories and tags
- Search functionality
- SEO optimization

### [Podcast Section](./features/podcast-section.md) *(To be created)*
Podcast hosting and playback features.
- Episode listing
- Audio player controls
- Show notes
- Platform links (Spotify, Apple, YouTube)
- RSS feed

### [Books & Shop](./features/books-shop.md) *(To be created)*
Books and merchandise showcase.
- Books grid with covers
- Purchase links (Amazon, Bookshop)
- Product catalog
- External checkout links

### [Comments System](./features/comments-system.md) *(To be created)*
Threaded comments with moderation.
- Comment submission form
- Nested replies
- Gravatar integration
- Moderation workflow
- Spam protection

### [Newsletter](./features/newsletter.md) *(To be created)*
Email subscription management.
- Subscription form
- Confirmation flow
- Subscriber management
- Integration options (Mailchimp, ConvertKit)

### [Admin Dashboard](./features/admin-dashboard.md) *(To be created)*
Complete CMS interface.
- Dashboard overview with stats
- Post editor with rich text
- Media library
- Content management
- Settings editor

### [Homepage](./features/homepage.md) *(To be created)*
Homepage layout and sections.
- Hero section
- Professional roles showcase
- Featured posts
- About section
- Newsletter signup
- Social links

---

## 🎨 Components Documentation

### [Component Library](./components/component-library.md) *(To be created)*
All reusable components with specifications.
- Button (variants, sizes, states)
- Card, Modal, Toast
- Input, Select, Textarea
- Badge, Avatar, Pagination
- PostCard, CommentItem
- Props and usage examples

### [Layout Components](./components/layout.md) *(To be created)*
Page layout components.
- Header, Footer, Navigation
- Container, Sidebar
- AdminLayout, MobileMenu

### [Form Components](./components/forms.md) *(To be created)*
Form elements and validation.
- Form inputs with error states
- Validation patterns
- React Hook Form integration
- Zod schemas

### [Admin Components](./components/admin.md) *(To be created)*
Admin-specific components.
- PostEditor, RichTextEditor
- MediaLibrary, ImageUploader
- PostsTable, CommentsTable
- DashboardStats

---

## 🚀 Deployment Documentation

### [Deployment Guide](./deployment/deployment-guide.md) *(To be created)*
Step-by-step deployment instructions.
- Vercel deployment
- Supabase setup
- Environment variables
- Domain configuration
- SSL and redirects

### [Environment Variables](./deployment/environment-variables.md) *(To be created)*
Required environment variables.
- Supabase credentials
- Site configuration
- Analytics IDs
- Newsletter API keys

### [CI/CD](./deployment/cicd.md) *(To be created)*
Continuous integration and deployment.
- GitHub Actions workflow
- Automated testing
- Build and deploy pipeline
- Environment management

---

## 📖 Guides

### [Setup Guide](./guides/setup.md) *(To be created)*
Initial project setup instructions.
- Prerequisites
- Installation steps
- Supabase configuration
- First run
- Troubleshooting

### [Development Workflow](./guides/development-workflow.md) *(To be created)*
Development best practices.
- Git workflow (branches, commits)
- Code style guidelines
- Pull request process
- Code review checklist

### [Testing Strategy](./guides/testing.md) *(To be created)*
Testing approach and examples.
- Unit tests
- Integration tests
- E2E tests (Playwright)
- Coverage targets
- Running tests

### [SEO Guide](./guides/seo.md) *(To be created)*
SEO optimization strategies.
- Meta tags templates
- Structured data (JSON-LD)
- Open Graph tags
- Sitemap generation
- robots.txt

### [Performance](./guides/performance.md) *(To be created)*
Performance optimization techniques.
- Code splitting
- Image optimization
- Caching strategies
- Bundle analysis
- Lighthouse audits

---

## 📋 Documentation Status

### ✅ Completed
- Main index (CLAUDE.md)
- README.md
- Architecture (Tech Stack, Design System, File Structure)
- Database (Schema, RLS Policies)
- Documentation Index (this file)

### 🚧 In Progress
- None currently

### ⏳ Planned
- Database (Queries, Storage)
- All Features documentation
- All Components documentation
- All Deployment documentation
- All Guides documentation

---

## 🤝 Contributing to Documentation

### Adding New Documentation

1. **Choose the right location**
   - Architecture: System-wide decisions
   - Database: Data structure and queries
   - Features: User-facing functionality
   - Components: UI component specs
   - Deployment: Production setup
   - Guides: How-to instructions

2. **Create the file**
   - Use kebab-case for filenames
   - Add `.md` extension
   - Place in appropriate subdirectory

3. **Follow the template**
   - Start with H1 title
   - Add overview/introduction
   - Use H2 for main sections
   - Include code examples
   - Add links to related docs

4. **Update indexes**
   - Add entry to this file
   - Add link to CLAUDE.md if major topic
   - Update README.md if needed

### Documentation Standards

- **Heading Hierarchy:** Use H1 for title, H2 for sections, H3 for subsections
- **Code Blocks:** Always specify language for syntax highlighting
- **Links:** Use relative links for internal documentation
- **Length:** Keep files under 500 lines when possible
- **Examples:** Include practical code examples
- **Structure:** Clear sections with descriptive headings

---

## 🔍 Quick Find

Looking for something specific? Here's a quick reference:

- **Getting Started?** → [Setup Guide](./guides/setup.md)
- **Database Structure?** → [Schema](./database/schema.md)
- **Colors and Fonts?** → [Design System](./architecture/design-system.md)
- **Component Props?** → [Component Library](./components/component-library.md)
- **Deploying?** → [Deployment Guide](./deployment/deployment-guide.md)
- **Security Policies?** → [RLS Policies](./database/rls-policies.md)
- **File Organization?** → [File Structure](./architecture/file-structure.md)

---

**Last Updated:** 2025-01-17
**Total Files:** 6 created, 18 planned
**Total Size:** ~50KB (modularized from 300KB monolith)
