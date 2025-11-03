# Common Components - Usage Examples

Complete examples demonstrating how to use the common UI components in real-world scenarios.

## 📝 Form Example

A complete form using Input, Textarea, and Button components:

```jsx
import { useState } from 'react';
import { Button, Input, Textarea, Badge } from '@/components/common';

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Your form submission logic here
    await submitForm(formData);

    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Input
        label="Name"
        name="name"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        placeholder="Enter your name"
        required
        error={errors.name}
      />

      <Input
        label="Email"
        type="email"
        name="email"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        placeholder="your@email.com"
        required
        error={errors.email}
        helperText="We'll never share your email"
      />

      <Textarea
        label="Message"
        name="message"
        value={formData.message}
        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
        placeholder="Your message..."
        required
        rows={6}
        maxLength={500}
        showCount
        error={errors.message}
      />

      <div className="flex gap-3">
        <Button type="submit" variant="primary" loading={loading} fullWidth>
          Send Message
        </Button>
        <Button type="button" variant="outline" onClick={handleReset}>
          Reset
        </Button>
      </div>
    </form>
  );
}
```

## 📰 Blog Post Card Example

Using Card, Badge, and Avatar components:

```jsx
import { Card, Badge, Avatar } from '@/components/common';

function BlogPostCard({ post }) {
  return (
    <Card hover padding="lg" shadow="md">
      {/* Featured Image */}
      <img
        src={post.image}
        alt={post.title}
        className="w-full h-48 object-cover rounded-lg mb-4"
      />

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-3">
        {post.tags.map(tag => (
          <Badge key={tag} variant="primary" size="sm">
            {tag}
          </Badge>
        ))}
      </div>

      {/* Title & Excerpt */}
      <h3 className="text-2xl font-heading font-bold mb-2">
        {post.title}
      </h3>
      <p className="text-text-secondary mb-4">
        {post.excerpt}
      </p>

      {/* Author & Date */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar
            src={post.author.avatar}
            name={post.author.name}
            size="sm"
          />
          <span className="text-sm text-text-secondary">
            {post.author.name}
          </span>
        </div>
        <span className="text-sm text-text-muted">
          {post.publishedAt}
        </span>
      </div>
    </Card>
  );
}
```

## 🗑️ Delete Confirmation Modal Example

Using Modal and Button components:

```jsx
import { useState } from 'react';
import { Modal, Button } from '@/components/common';

function DeletePostButton({ postId, postTitle }) {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    await deletePost(postId);
    setLoading(false);
    setIsOpen(false);
  };

  return (
    <>
      <Button
        variant="outline"
        onClick={() => setIsOpen(true)}
        className="text-red-600 border-red-600 hover:bg-red-600"
      >
        Delete Post
      </Button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Delete Post"
        size="md"
        footer={
          <>
            <Button
              variant="ghost"
              onClick={() => setIsOpen(false)}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              variant="accent"
              onClick={handleDelete}
              loading={loading}
            >
              Delete
            </Button>
          </>
        }
      >
        <p className="text-text-secondary">
          Are you sure you want to delete <strong>{postTitle}</strong>?
          This action cannot be undone.
        </p>
      </Modal>
    </>
  );
}
```

## 📄 Pagination Example

Using Pagination and Loader components:

```jsx
import { useState, useEffect } from 'react';
import { Container, Pagination, Loader } from '@/components/common';

function BlogList() {
  const [posts, setPosts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      const data = await getPosts(currentPage);
      setPosts(data.posts);
      setTotalPages(data.totalPages);
      setLoading(false);
    };

    fetchPosts();
  }, [currentPage]);

  if (loading) {
    return (
      <Container>
        <Loader variant="spinner" size="lg" text="Loading posts..." />
      </Container>
    );
  }

  return (
    <Container size="lg">
      <div className="space-y-8">
        {/* Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map(post => (
            <BlogPostCard key={post.id} post={post} />
          ))}
        </div>

        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          showPrevNext
          showFirstLast
        />
      </div>
    </Container>
  );
}
```

## 🏷️ Tag Filter Example

Using Badge with removable functionality:

```jsx
import { useState } from 'react';
import { Badge, Button } from '@/components/common';

function TagFilter({ availableTags }) {
  const [selectedTags, setSelectedTags] = useState([]);

  const handleAddTag = (tag) => {
    if (!selectedTags.includes(tag)) {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleRemoveTag = (tag) => {
    setSelectedTags(selectedTags.filter(t => t !== tag));
  };

  const handleClearAll = () => {
    setSelectedTags([]);
  };

  return (
    <div className="space-y-4">
      {/* Selected Tags */}
      {selectedTags.length > 0 && (
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm font-medium text-text-secondary">
            Filters:
          </span>
          {selectedTags.map(tag => (
            <Badge
              key={tag}
              variant="primary"
              removable
              onRemove={() => handleRemoveTag(tag)}
            >
              {tag}
            </Badge>
          ))}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClearAll}
          >
            Clear All
          </Button>
        </div>
      )}

      {/* Available Tags */}
      <div className="flex gap-2 flex-wrap">
        {availableTags.map(tag => (
          <Badge
            key={tag}
            variant={selectedTags.includes(tag) ? 'primary' : 'gray'}
            onClick={() => handleAddTag(tag)}
            className="cursor-pointer"
          >
            {tag}
          </Badge>
        ))}
      </div>
    </div>
  );
}
```

## 👥 User List with Avatars Example

Using Avatar, Card, and Badge components:

```jsx
import { Avatar, Card, Badge } from '@/components/common';

function UserList({ users }) {
  return (
    <div className="space-y-3">
      {users.map(user => (
        <Card key={user.id} padding="md" hover>
          <div className="flex items-center justify-between">
            {/* User Info */}
            <div className="flex items-center gap-4">
              <Avatar
                src={user.avatar}
                name={user.name}
                size="md"
                status={user.onlineStatus}
              />
              <div>
                <h4 className="font-semibold text-text-primary">
                  {user.name}
                </h4>
                <p className="text-sm text-text-secondary">
                  {user.email}
                </p>
              </div>
            </div>

            {/* Role Badge */}
            <Badge
              variant={user.role === 'admin' ? 'accent' : 'gray'}
              size="sm"
            >
              {user.role}
            </Badge>
          </div>
        </Card>
      ))}
    </div>
  );
}
```

## 🔍 Search with Loading States Example

Using Input, Loader, and Card components:

```jsx
import { useState, useEffect } from 'react';
import { Input, Loader, Card } from '@/components/common';

function SearchPosts() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (query.length < 3) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      const data = await searchPosts(query);
      setResults(data);
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  const SearchIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  );

  return (
    <div className="space-y-6">
      {/* Search Input */}
      <Input
        type="search"
        placeholder="Search posts..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        leftIcon={<SearchIcon />}
        helperText="Enter at least 3 characters to search"
      />

      {/* Loading State */}
      {loading && (
        <div className="flex justify-center py-8">
          <Loader variant="dots" size="md" text="Searching..." />
        </div>
      )}

      {/* Search Results */}
      {!loading && results.length > 0 && (
        <div className="space-y-4">
          {results.map(post => (
            <Card key={post.id} padding="md" hover>
              <h4 className="font-semibold mb-2">{post.title}</h4>
              <p className="text-sm text-text-secondary">{post.excerpt}</p>
            </Card>
          ))}
        </div>
      )}

      {/* No Results */}
      {!loading && query.length >= 3 && results.length === 0 && (
        <p className="text-center text-text-secondary py-8">
          No posts found for "{query}"
        </p>
      )}
    </div>
  );
}
```

## 📱 Responsive Layout Example

Using Container component with different sizes:

```jsx
import { Container, Card } from '@/components/common';

function HomePage() {
  return (
    <>
      {/* Hero Section - Full Width */}
      <div className="bg-primary text-white py-20">
        <Container size="xl">
          <h1 className="text-5xl font-heading font-bold mb-4">
            Welcome to My Blog
          </h1>
          <p className="text-xl">
            Sharing thoughts on design, development, and creativity
          </p>
        </Container>
      </div>

      {/* Featured Posts - Large Container */}
      <Container size="lg" className="py-16">
        <h2 className="text-3xl font-heading font-bold mb-8">
          Featured Posts
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {/* Post cards here */}
        </div>
      </Container>

      {/* About Section - Medium Container (for readability) */}
      <div className="bg-background py-16">
        <Container size="md">
          <h2 className="text-3xl font-heading font-bold mb-6">
            About Me
          </h2>
          <p className="text-lg leading-relaxed text-text-secondary">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit...
          </p>
        </Container>
      </div>
    </>
  );
}
```

## 🎨 Component Combinations

### Action Card with All Components

```jsx
import { Card, Badge, Avatar, Button } from '@/components/common';

function ActionCard({ item, onEdit, onDelete }) {
  return (
    <Card padding="lg" shadow="soft">
      <div className="flex items-start justify-between mb-4">
        <Badge variant="success">Published</Badge>
        <div className="flex gap-2">
          <Button size="sm" variant="ghost" onClick={onEdit}>
            Edit
          </Button>
          <Button size="sm" variant="ghost" onClick={onDelete}>
            Delete
          </Button>
        </div>
      </div>

      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
      <p className="text-text-secondary mb-4">{item.description}</p>

      <div className="flex items-center gap-3">
        <Avatar src={item.author.avatar} name={item.author.name} size="sm" />
        <div className="text-sm">
          <p className="font-medium">{item.author.name}</p>
          <p className="text-text-muted">{item.date}</p>
        </div>
      </div>
    </Card>
  );
}
```

These examples demonstrate how to combine and use the common components in real-world scenarios. Mix and match components to create your desired UI!
