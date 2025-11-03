# File Structure

## Complete Project Structure

```
blog-website/
├── docs/                          # Documentation
│   ├── architecture/              # Architecture docs
│   │   ├── tech-stack.md
│   │   ├── design-system.md
│   │   └── file-structure.md
│   ├── database/                  # Database docs
│   │   ├── schema.md
│   │   ├── queries.md
│   │   └── rls-policies.md
│   ├── features/                  # Feature specifications
│   │   ├── blog-system.md
│   │   ├── podcast-section.md
│   │   ├── admin-dashboard.md
│   │   └── comments-system.md
│   ├── components/                # Component specs
│   │   └── component-library.md
│   ├── deployment/                # Deployment guides
│   │   └── deployment-guide.md
│   └── guides/                    # Development guides
│       ├── setup.md
│       └── development-workflow.md
│
├── public/                        # Static assets
│   ├── fonts/                     # Custom fonts
│   └── images/                    # Public images
│
├── src/                           # Source code
│   ├── components/                # React components
│   │   ├── common/                # Reusable components
│   │   │   ├── Button.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Textarea.jsx
│   │   │   ├── Select.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── Toast.jsx
│   │   │   ├── Loader.jsx
│   │   │   ├── Badge.jsx
│   │   │   ├── Avatar.jsx
│   │   │   └── Pagination.jsx
│   │   │
│   │   ├── layout/                # Layout components
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Navigation.jsx
│   │   │   ├── MobileMenu.jsx
│   │   │   └── Container.jsx
│   │   │
│   │   ├── blog/                  # Blog-specific components
│   │   │   ├── PostCard.jsx
│   │   │   ├── PostGrid.jsx
│   │   │   ├── PostContent.jsx
│   │   │   ├── PostMeta.jsx
│   │   │   ├── PostHeader.jsx
│   │   │   ├── CommentSection.jsx
│   │   │   ├── CommentForm.jsx
│   │   │   ├── CommentItem.jsx
│   │   │   ├── RelatedPosts.jsx
│   │   │   ├── CategoryFilter.jsx
│   │   │   ├── TagCloud.jsx
│   │   │   └── SearchBar.jsx
│   │   │
│   │   ├── home/                  # Homepage components
│   │   │   ├── Hero.jsx
│   │   │   ├── AboutSection.jsx
│   │   │   ├── RolesSection.jsx
│   │   │   ├── FeaturedPosts.jsx
│   │   │   ├── NewsletterSignup.jsx
│   │   │   └── SocialLinks.jsx
│   │   │
│   │   ├── podcast/               # Podcast components
│   │   │   ├── EpisodeCard.jsx
│   │   │   ├── AudioPlayer.jsx
│   │   │   └── EpisodeList.jsx
│   │   │
│   │   ├── books/                 # Books components
│   │   │   ├── BookCard.jsx
│   │   │   └── BooksList.jsx
│   │   │
│   │   ├── shop/                  # Shop components
│   │   │   ├── ProductCard.jsx
│   │   │   └── ProductGrid.jsx
│   │   │
│   │   └── admin/                 # Admin components
│   │       ├── AdminLayout.jsx
│   │       ├── Sidebar.jsx
│   │       ├── DashboardStats.jsx
│   │       ├── PostEditor.jsx
│   │       ├── RichTextEditor.jsx
│   │       ├── ImageUploader.jsx
│   │       ├── MediaLibrary.jsx
│   │       ├── PostsTable.jsx
│   │       ├── CommentsTable.jsx
│   │       ├── SubscribersTable.jsx
│   │       └── SettingsForm.jsx
│   │
│   ├── pages/                     # Page components
│   │   ├── public/                # Public pages
│   │   │   ├── Home.jsx
│   │   │   ├── Blog.jsx
│   │   │   ├── BlogPost.jsx
│   │   │   ├── Category.jsx
│   │   │   ├── Tag.jsx
│   │   │   ├── Podcast.jsx
│   │   │   ├── PodcastEpisode.jsx
│   │   │   ├── Books.jsx
│   │   │   ├── Shop.jsx
│   │   │   ├── Connect.jsx
│   │   │   └── NotFound.jsx
│   │   │
│   │   └── admin/                 # Admin pages
│   │       ├── Dashboard.jsx
│   │       ├── Login.jsx
│   │       ├── ManagePosts.jsx
│   │       ├── CreatePost.jsx
│   │       ├── EditPost.jsx
│   │       ├── ManagePodcasts.jsx
│   │       ├── ManageBooks.jsx
│   │       ├── ManageProducts.jsx
│   │       ├── ManageComments.jsx
│   │       ├── ManageSubscribers.jsx
│   │       ├── MediaLibrary.jsx
│   │       └── Settings.jsx
│   │
│   ├── hooks/                     # Custom React hooks
│   │   ├── useAuth.js             # Authentication hook
│   │   ├── usePosts.js            # Blog posts hook
│   │   ├── usePost.js             # Single post hook
│   │   ├── usePodcasts.js         # Podcasts hook
│   │   ├── useBooks.js            # Books hook
│   │   ├── useProducts.js         # Products hook
│   │   ├── useComments.js         # Comments hook
│   │   ├── useCategories.js       # Categories hook
│   │   ├── useTags.js             # Tags hook
│   │   ├── useSettings.js         # Site settings hook
│   │   ├── useNewsletter.js       # Newsletter hook
│   │   ├── useMediaLibrary.js     # Media library hook
│   │   └── useToast.js            # Toast notifications hook
│   │
│   ├── context/                   # React Context providers
│   │   ├── AuthContext.jsx        # Auth state management
│   │   ├── ToastContext.jsx       # Toast notifications
│   │   └── ThemeContext.jsx       # Theme preferences
│   │
│   ├── services/                  # External services
│   │   ├── supabase.js            # Supabase client config
│   │   ├── api/                   # API service layer
│   │   │   ├── posts.js           # Blog posts API
│   │   │   ├── podcasts.js        # Podcasts API
│   │   │   ├── books.js           # Books API
│   │   │   ├── products.js        # Products API
│   │   │   ├── comments.js        # Comments API
│   │   │   ├── newsletter.js      # Newsletter API
│   │   │   ├── media.js           # Media upload API
│   │   │   └── settings.js        # Settings API
│   │   └── utils/                 # Utility functions
│   │       ├── slugify.js         # Generate URL slugs
│   │       ├── readingTime.js     # Calculate reading time
│   │       ├── formatDate.js      # Date formatting
│   │       ├── truncate.js        # Text truncation
│   │       └── validators.js      # Form validators
│   │
│   ├── styles/                    # Global styles
│   │   ├── index.css              # Main stylesheet
│   │   ├── variables.css          # CSS variables
│   │   └── utilities.css          # Utility classes
│   │
│   ├── lib/                       # Library code
│   │   └── constants.js           # App constants
│   │
│   ├── App.jsx                    # Main App component
│   ├── main.jsx                   # Entry point
│   └── routes.jsx                 # Route definitions
│
├── .env.example                   # Example environment variables
├── .env.local                     # Local environment variables (gitignored)
├── .gitignore                     # Git ignore rules
├── .eslintrc.js                   # ESLint configuration
├── .prettierrc                    # Prettier configuration
├── package.json                   # NPM dependencies
├── vite.config.js                 # Vite configuration
├── tailwind.config.js             # Tailwind CSS configuration
├── postcss.config.js              # PostCSS configuration
├── index.html                     # HTML entry point
├── README.md                      # Project documentation
└── CLAUDE.md                      # AI assistant reference (this file)
```

## Directory Responsibilities

### `/docs`
Contains all project documentation organized by topic. Each subdirectory focuses on a specific aspect of the project.

### `/public`
Static assets served directly without processing. Includes fonts, logos, and images that don't need optimization.

### `/src/components`
All React components organized by feature area. Common components are reusable across the application.

### `/src/pages`
Top-level page components that represent routes. Split into public-facing and admin pages.

### `/src/hooks`
Custom React hooks for reusable stateful logic. Each hook encapsulates specific functionality.

### `/src/services`
External service integrations and business logic. API calls and data transformation happen here.

### `/src/styles`
Global CSS files and Tailwind configuration. Component-specific styles use Tailwind classes.

## Naming Conventions

### Files
- Components: PascalCase (e.g., `PostCard.jsx`)
- Hooks: camelCase with 'use' prefix (e.g., `useAuth.js`)
- Utilities: camelCase (e.g., `formatDate.js`)
- Constants: camelCase (e.g., `constants.js`)

### Components
- Component names match file names
- One component per file
- Use `.jsx` extension for files containing JSX

### Directories
- Use lowercase with hyphens for multi-word names (e.g., `blog-post`)
- Group related files by feature

## Import Patterns

### Absolute Imports
Configure path aliases in `vite.config.js`:

```javascript
import { defineConfig } from 'vite';

export default defineConfig({
  resolve: {
    alias: {
      '@': '/src',
      '@components': '/src/components',
      '@pages': '/src/pages',
      '@hooks': '/src/hooks',
      '@services': '/src/services',
      '@styles': '/src/styles',
    },
  },
});
```

### Usage
```javascript
// Instead of relative imports
import Button from '../../../components/common/Button';

// Use absolute imports
import Button from '@components/common/Button';
```
