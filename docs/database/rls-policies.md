# Row Level Security (RLS) Policies

## Overview

Supabase Row Level Security policies control data access at the database level. These policies ensure that users can only access data they're authorized to see.

## Enable RLS on All Tables

```sql
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE post_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE post_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE podcasts ENABLE ROW LEVEL SECURITY;
ALTER TABLE books ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE media_library ENABLE ROW LEVEL SECURITY;
```

---

## Blog Posts Policies

### Public Read Access
```sql
CREATE POLICY "Published posts are viewable by everyone"
  ON blog_posts FOR SELECT
  USING (status = 'published' AND published_at <= NOW());
```

### Admin Full Access
```sql
CREATE POLICY "Authenticated users can manage posts"
  ON blog_posts FOR ALL
  USING (auth.role() = 'authenticated');
```

---

## Categories & Tags Policies

### Public Read
```sql
CREATE POLICY "Categories are viewable by everyone"
  ON categories FOR SELECT
  USING (true);

CREATE POLICY "Tags are viewable by everyone"
  ON tags FOR SELECT
  USING (true);
```

### Admin Manage
```sql
CREATE POLICY "Authenticated users can manage categories"
  ON categories FOR ALL
  USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage tags"
  ON tags FOR ALL
  USING (auth.role() = 'authenticated');
```

---

## Junction Tables Policies

### Public Read
```sql
CREATE POLICY "Post categories are viewable by everyone"
  ON post_categories FOR SELECT
  USING (true);

CREATE POLICY "Post tags are viewable by everyone"
  ON post_tags FOR SELECT
  USING (true);
```

### Admin Manage
```sql
CREATE POLICY "Authenticated users can manage post categories"
  ON post_categories FOR ALL
  USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage post tags"
  ON post_tags FOR ALL
  USING (auth.role() = 'authenticated');
```

---

## Comments Policies

### Anyone Can Submit
```sql
CREATE POLICY "Anyone can submit comments"
  ON comments FOR INSERT
  WITH CHECK (status = 'pending');
```

### Public Read Approved
```sql
CREATE POLICY "Approved comments are viewable by everyone"
  ON comments FOR SELECT
  USING (status = 'approved');
```

### Admin Full Access
```sql
CREATE POLICY "Authenticated users can manage comments"
  ON comments FOR ALL
  USING (auth.role() = 'authenticated');
```

---

## Newsletter Subscribers Policies

### Anyone Can Subscribe
```sql
CREATE POLICY "Anyone can subscribe to newsletter"
  ON newsletter_subscribers FOR INSERT
  WITH CHECK (true);
```

### Subscribers Can Update Their Own
```sql
CREATE POLICY "Subscribers can update their own record"
  ON newsletter_subscribers FOR UPDATE
  USING (email = current_setting('request.headers')::json->>'user-email')
  WITH CHECK (email = current_setting('request.headers')::json->>'user-email');
```

### Admin Full Access
```sql
CREATE POLICY "Authenticated users can manage subscribers"
  ON newsletter_subscribers FOR ALL
  USING (auth.role() = 'authenticated');
```

---

## Podcasts Policies

### Public Read Published
```sql
CREATE POLICY "Published podcasts viewable by everyone"
  ON podcasts FOR SELECT
  USING (status = 'published');
```

### Admin Full Access
```sql
CREATE POLICY "Authenticated users full access to podcasts"
  ON podcasts FOR ALL
  USING (auth.role() = 'authenticated');
```

---

## Books Policies

### Public Read All
```sql
CREATE POLICY "Books viewable by everyone"
  ON books FOR SELECT
  USING (true);
```

### Admin Full Access
```sql
CREATE POLICY "Authenticated users can manage books"
  ON books FOR ALL
  USING (auth.role() = 'authenticated');
```

---

## Products Policies

### Public Read Active
```sql
CREATE POLICY "Active products viewable by everyone"
  ON products FOR SELECT
  USING (active = true);
```

### Admin Full Access
```sql
CREATE POLICY "Authenticated users can manage products"
  ON products FOR ALL
  USING (auth.role() = 'authenticated');
```

---

## Site Settings Policies

### Public Read All
```sql
CREATE POLICY "Site settings are viewable by everyone"
  ON site_settings FOR SELECT
  USING (true);
```

### Admin Full Access
```sql
CREATE POLICY "Authenticated users can manage settings"
  ON site_settings FOR ALL
  USING (auth.role() = 'authenticated');
```

---

## Media Library Policies

### Public Read All
```sql
CREATE POLICY "Media files are viewable by everyone"
  ON media_library FOR SELECT
  USING (true);
```

### Admin Full Access
```sql
CREATE POLICY "Authenticated users can manage media"
  ON media_library FOR ALL
  USING (auth.role() = 'authenticated');
```

---

## Storage Bucket Policies

### Media Bucket

```sql
-- Upload policy
CREATE POLICY "Authenticated users can upload media"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'media');

-- Read policy
CREATE POLICY "Media files are publicly accessible"
  ON storage.objects FOR SELECT
  TO public
  USING (bucket_id = 'media');

-- Delete policy
CREATE POLICY "Authenticated users can delete media"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'media');
```

### Podcasts Bucket

```sql
CREATE POLICY "Authenticated users can upload podcasts"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'podcasts');

CREATE POLICY "Podcast files are publicly accessible"
  ON storage.objects FOR SELECT
  TO public
  USING (bucket_id = 'podcasts');

CREATE POLICY "Authenticated users can delete podcast files"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'podcasts');
```

### Books Bucket

```sql
CREATE POLICY "Authenticated users can upload book covers"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'books');

CREATE POLICY "Book covers are publicly accessible"
  ON storage.objects FOR SELECT
  TO public
  USING (bucket_id = 'books');

CREATE POLICY "Authenticated users can delete book covers"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'books');
```

### Products Bucket

```sql
CREATE POLICY "Authenticated users can upload product images"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'products');

CREATE POLICY "Product images are publicly accessible"
  ON storage.objects FOR SELECT
  TO public
  USING (bucket_id = 'products');

CREATE POLICY "Authenticated users can delete product images"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'products');
```

---

## Policy Testing

### Test Public Access
```sql
-- Should return only published posts
SELECT * FROM blog_posts;

-- Should return all categories
SELECT * FROM categories;

-- Should return only approved comments
SELECT * FROM comments;
```

### Test Authenticated Access
```sql
-- Set auth context (for testing)
SET request.jwt.claim.role = 'authenticated';

-- Should return all posts (including drafts)
SELECT * FROM blog_posts;

-- Should be able to insert/update/delete
INSERT INTO blog_posts (title, slug, content) VALUES (...);
```

## Security Notes

1. **Never disable RLS** in production without policies
2. **Test policies thoroughly** before deployment
3. **Use `auth.uid()`** for user-specific policies (future enhancement)
4. **Audit policy changes** regularly
5. **Monitor unauthorized access attempts** via Supabase logs

## Future Enhancements

### Author-Specific Policies
```sql
-- Authors can only edit their own posts
CREATE POLICY "Authors can edit own posts"
  ON blog_posts FOR UPDATE
  USING (auth.uid() = author_id);
```

### Role-Based Policies
```sql
-- Editors can approve comments
CREATE POLICY "Editors can approve comments"
  ON comments FOR UPDATE
  USING (
    auth.jwt() ->> 'role' IN ('admin', 'editor')
  );
```
