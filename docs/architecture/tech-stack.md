# Technology Stack

## Overview

This document outlines the complete technology stack for the personal blog and portfolio website.

## Frontend

### Core Framework
- **React 18+** - Modern UI library with hooks and concurrent features
- **Vite** - Fast build tool and dev server
- **React Router v6** - Client-side routing

### Styling
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS processing with autoprefixer

### Rich Text Editing
- **TipTap** - Headless editor framework
  - `@tiptap/react`
  - `@tiptap/starter-kit`
  - `@tiptap/extension-image`
  - `@tiptap/extension-link`

### Forms & Validation
- **React Hook Form** - Performant form library
- **Zod** - TypeScript-first schema validation
- **@hookform/resolvers** - Validation resolver for React Hook Form

### State Management
- **React Context API** - Built-in state management
- **Custom Hooks** - Reusable state logic

### UI Components & Utilities
- **Lucide React** - Icon library
- **date-fns** - Date manipulation and formatting
- **clsx** - Conditional classNames utility
- **tailwind-merge** - Merge Tailwind classes intelligently

## Backend

### Database & Auth
- **Supabase** - PostgreSQL database with built-in features
  - PostgreSQL database
  - Row Level Security (RLS)
  - Real-time subscriptions
  - Authentication
  - Storage buckets

### API Client
- **@supabase/supabase-js** - Official Supabase JavaScript client

## Development Tools

### Build Tools
- **Vite** - Frontend build tool
- **@vitejs/plugin-react** - React plugin for Vite

### Code Quality
- **ESLint** - JavaScript linting
- **Prettier** - Code formatting
- **Airbnb Style Guide** - Code style standards

### Version Control
- **Git** - Source control
- **GitHub** - Repository hosting

## Production Dependencies

```json
{
  "@supabase/supabase-js": "^2.38.0",
  "@tiptap/react": "^2.1.0",
  "@tiptap/starter-kit": "^2.1.0",
  "@tiptap/extension-image": "^2.1.0",
  "@tiptap/extension-link": "^2.1.0",
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.20.0",
  "react-hook-form": "^7.48.0",
  "zod": "^3.22.4",
  "@hookform/resolvers": "^3.3.2",
  "date-fns": "^2.30.0",
  "lucide-react": "^0.294.0",
  "clsx": "^2.0.0",
  "tailwind-merge": "^2.0.0"
}
```

## Development Dependencies

```json
{
  "vite": "^5.0.0",
  "@vitejs/plugin-react": "^4.2.0",
  "tailwindcss": "^3.3.5",
  "postcss": "^8.4.32",
  "autoprefixer": "^10.4.16",
  "eslint": "^8.54.0",
  "prettier": "^3.1.0"
}
```

## Deployment

### Hosting
- **Vercel** - Frontend hosting (recommended)
  - Or Netlify as alternative

### Backend
- **Supabase Cloud** - Managed PostgreSQL and services

## Browser Support

- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Targets

- Lighthouse Score: > 90 (all categories)
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Time to Interactive: < 3.5s
- Cumulative Layout Shift: < 0.1
- Bundle Size: < 200KB initial bundle
