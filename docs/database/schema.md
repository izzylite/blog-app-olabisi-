# Database Schema

## Overview

Complete PostgreSQL database schema for Supabase backend.

## Tables

### 1. users
Admin users for the content management system.

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  full_name TEXT NOT NULL,
  avatar_url TEXT,
  bio TEXT,
  role TEXT DEFAULT 'admin', -- 'admin', 'editor', 'author'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**Fields:**
- `id`: Unique identifier
- `email`: Login email (unique)
- `password_hash`: Hashed password
- `full_name`: Display name
- `avatar_url`: Profile picture URL
- `bio`: Short biography
- `role`: Access level
- `created_at`, `updated_at`: Timestamps

---

### 2. blog_posts
Core blog content.

```sql
CREATE TABLE blog_posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT,
  content JSONB NOT NULL, -- TipTap JSON format
  featured_image_url TEXT,
  featured_image_alt TEXT,
  author_id UUID REFERENCES users(id) ON DELETE SET NULL,
  status TEXT DEFAULT 'draft', -- 'draft', 'published', 'archived'
  published_at TIMESTAMP WITH TIME ZONE,
  views_count INTEGER DEFAULT 0,
  reading_time_minutes INTEGER, -- Auto-calculated
  seo_title TEXT,
  seo_description TEXT,
  seo_keywords TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX idx_blog_posts_status ON blog_posts(status);
CREATE INDEX idx_blog_posts_published_at ON blog_posts(published_at DESC);
```

**Fields:**
- `content`: Stored as TipTap JSON for rich formatting
- `status`: Controls visibility (draft/published/archived)
- `slug`: URL-friendly identifier
- `reading_time_minutes`: Auto-calculated from content
- `seo_*`: Search engine optimization fields

---

### 3. categories
Blog post categories.

```sql
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT UNIQUE NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  color TEXT, -- Hex color for UI display
  icon TEXT, -- Icon name from lucide-react
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

---

### 4. tags
Blog post tags (folksonomy).

```sql
CREATE TABLE tags (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT UNIQUE NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

---

### 5. post_categories
Junction table for many-to-many relationship between posts and categories.

```sql
CREATE TABLE post_categories (
  post_id UUID REFERENCES blog_posts(id) ON DELETE CASCADE,
  category_id UUID REFERENCES categories(id) ON DELETE CASCADE,
  PRIMARY KEY (post_id, category_id)
);
```

---

### 6. post_tags
Junction table for many-to-many relationship between posts and tags.

```sql
CREATE TABLE post_tags (
  post_id UUID REFERENCES blog_posts(id) ON DELETE CASCADE,
  tag_id UUID REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (post_id, tag_id)
);
```

---

### 7. podcasts
Podcast episodes with metadata.

```sql
CREATE TABLE podcasts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  content JSONB, -- Rich content for show notes
  cover_image_url TEXT,
  audio_url TEXT NOT NULL,
  duration_seconds INTEGER,
  episode_number INTEGER,
  season_number INTEGER,
  published_at TIMESTAMP WITH TIME ZONE,
  status TEXT DEFAULT 'draft', -- 'draft', 'published'
  listens_count INTEGER DEFAULT 0,
  spotify_url TEXT,
  apple_podcasts_url TEXT,
  youtube_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_podcasts_slug ON podcasts(slug);
CREATE INDEX idx_podcasts_published_at ON podcasts(published_at DESC);
```

---

### 8. books
Published books showcase.

```sql
CREATE TABLE books (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  subtitle TEXT,
  description TEXT,
  cover_image_url TEXT NOT NULL,
  isbn TEXT,
  publication_date DATE,
  amazon_url TEXT,
  bookshop_url TEXT,
  other_purchase_links JSONB, -- Array of {platform, url}
  display_order INTEGER DEFAULT 0,
  featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**other_purchase_links format:**
```json
[
  {"platform": "Barnes & Noble", "url": "https://..."},
  {"platform": "Apple Books", "url": "https://..."}
]
```

---

### 9. products
Shop/merchandise items.

```sql
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  images JSONB NOT NULL, -- Array of image URLs
  price DECIMAL(10, 2),
  currency TEXT DEFAULT 'USD',
  shop_link TEXT NOT NULL, -- External shop URL
  category TEXT, -- 'clothing', 'accessories', 'digital', etc.
  display_order INTEGER DEFAULT 0,
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**images format:**
```json
[
  "https://storage.supabase.co/..../image1.jpg",
  "https://storage.supabase.co/..../image2.jpg"
]
```

---

### 10. newsletter_subscribers
Email newsletter subscribers.

```sql
CREATE TABLE newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  first_name TEXT,
  last_name TEXT,
  subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  active BOOLEAN DEFAULT TRUE,
  unsubscribed_at TIMESTAMP WITH TIME ZONE,
  source TEXT, -- 'homepage', 'blog_post', 'popup', etc.
  confirmation_token TEXT,
  confirmed BOOLEAN DEFAULT FALSE,
  confirmed_at TIMESTAMP WITH TIME ZONE
);

CREATE INDEX idx_newsletter_subscribers_email ON newsletter_subscribers(email);
CREATE INDEX idx_newsletter_subscribers_active ON newsletter_subscribers(active);
```

---

### 11. comments
Blog post comments with nested reply support.

```sql
CREATE TABLE comments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  post_id UUID REFERENCES blog_posts(id) ON DELETE CASCADE,
  parent_id UUID REFERENCES comments(id) ON DELETE CASCADE, -- For nested replies
  author_name TEXT NOT NULL,
  author_email TEXT NOT NULL,
  author_website TEXT,
  author_avatar_url TEXT, -- Gravatar or uploaded
  content TEXT NOT NULL,
  status TEXT DEFAULT 'pending', -- 'pending', 'approved', 'spam', 'trash'
  ip_address TEXT,
  user_agent TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_comments_post_id ON comments(post_id);
CREATE INDEX idx_comments_status ON comments(status);
CREATE INDEX idx_comments_created_at ON comments(created_at DESC);
```

---

### 12. site_settings
Global site configuration (key-value store).

```sql
CREATE TABLE site_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  description TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Default settings
INSERT INTO site_settings (key, value, description) VALUES
  ('site_title', '"Bunmi Adebiyi"', 'Site title'),
  ('site_tagline', '"Author | Speaker | Coach | CEO"', 'Site tagline'),
  ('hero_heading', '"Living a Life of Purpose"', 'Homepage hero heading'),
  ('hero_subheading', '"Empowering individuals to discover their purpose and live authentically"', 'Homepage hero subheading'),
  ('about_text', '""', 'About section content'),
  ('social_links', '{"linkedin": "", "instagram": "", "youtube": "", "twitter": "", "amazon": ""}', 'Social media URLs'),
  ('contact_email', '""', 'Contact email address'),
  ('newsletter_provider', '"mailchimp"', 'Newsletter service provider'),
  ('analytics_id', '""', 'Google Analytics ID');
```

---

### 13. media_library
Track uploaded media files.

```sql
CREATE TABLE media_library (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  filename TEXT NOT NULL,
  original_filename TEXT NOT NULL,
  file_path TEXT NOT NULL,
  file_url TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  file_size INTEGER NOT NULL, -- in bytes
  width INTEGER, -- for images
  height INTEGER, -- for images
  alt_text TEXT,
  caption TEXT,
  uploaded_by UUID REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_media_library_mime_type ON media_library(mime_type);
CREATE INDEX idx_media_library_created_at ON media_library(created_at DESC);
```

---

## Entity Relationships

```
users (1) ----< (many) blog_posts
users (1) ----< (many) media_library

blog_posts (many) >----< (many) categories [via post_categories]
blog_posts (many) >----< (many) tags [via post_tags]
blog_posts (1) ----< (many) comments

comments (1) ----< (many) comments [self-referencing for replies]
```

## Indexes

All tables have automatic indexes on:
- Primary keys (UUID)
- Foreign keys
- Unique constraints

Additional indexes for performance:
- `blog_posts`: slug, status, published_at
- `podcasts`: slug, published_at
- `comments`: post_id, status, created_at
- `newsletter_subscribers`: email, active
- `media_library`: mime_type, created_at

## Data Types

- **UUID**: Universal unique identifiers (auto-generated)
- **TEXT**: Variable-length strings
- **JSONB**: Binary JSON for structured data
- **TIMESTAMP WITH TIME ZONE**: Time-zone aware timestamps
- **INTEGER**: Whole numbers
- **DECIMAL(10, 2)**: Fixed-point decimals (for prices)
- **BOOLEAN**: True/false values
- **TEXT[]**: Array of text values

## Cascade Rules

- **ON DELETE CASCADE**: Child records deleted when parent is deleted
  - post_categories, post_tags
  - comments (when post deleted)
  - comments (when parent comment deleted)

- **ON DELETE SET NULL**: Foreign key set to NULL when parent is deleted
  - blog_posts.author_id
  - media_library.uploaded_by

## Migration Files

See `docs/database/migrations/` for SQL migration files to create all tables.
