// Mock data for testing admin dashboard without backend

export const mockComments = [
  {
    id: 1,
    post_id: 1,
    post_title: 'Getting Started with React 19',
    author_name: 'John Doe',
    author_email: 'john@example.com',
    content: 'Great article! Really helped me understand the new features.',
    status: 'approved',
    created_at: '2024-01-15T12:30:00Z',
    parent_id: null,
  },
  {
    id: 2,
    post_id: 1,
    post_title: 'Getting Started with React 19',
    author_name: 'Jane Smith',
    author_email: 'jane@example.com',
    content: 'Thanks for sharing this. When will the next part be published?',
    status: 'approved',
    created_at: '2024-01-15T14:00:00Z',
    parent_id: null,
  },
  {
    id: 3,
    post_id: 2,
    post_title: 'Building Scalable Applications',
    author_name: 'Mike Johnson',
    author_email: 'mike@example.com',
    content: 'I need more information about database scaling.',
    status: 'pending',
    created_at: '2024-01-16T09:00:00Z',
    parent_id: null,
  },
  {
    id: 4,
    post_id: 2,
    post_title: 'Building Scalable Applications',
    author_name: 'Spam Bot',
    author_email: 'spam@example.com',
    content: 'Buy cheap products at our website!!!',
    status: 'spam',
    created_at: '2024-01-16T10:00:00Z',
    parent_id: null,
  },
];

export const mockSubscribers = [
  {
    id: 1,
    email: 'subscriber1@example.com',
    name: 'Sarah Williams',
    status: 'active',
    subscribed_at: '2024-01-01T10:00:00Z',
    source: 'Website Form',
  },
  {
    id: 2,
    email: 'subscriber2@example.com',
    name: 'David Brown',
    status: 'active',
    subscribed_at: '2024-01-05T14:30:00Z',
    source: 'Blog Post',
  },
  {
    id: 3,
    email: 'subscriber3@example.com',
    name: 'Emily Davis',
    status: 'active',
    subscribed_at: '2024-01-10T09:15:00Z',
    source: 'Website Form',
  },
  {
    id: 4,
    email: 'unsubscribed@example.com',
    name: 'Tom Wilson',
    status: 'unsubscribed',
    subscribed_at: '2023-12-01T10:00:00Z',
    source: 'API',
  },
];

export const mockMedia = [
  {
    id: 1,
    filename: 'hero-image.jpg',
    url: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800',
    type: 'image',
    size: 245678,
    dimensions: { width: 1920, height: 1080 },
    uploaded_at: '2024-01-10T10:00:00Z',
  },
  {
    id: 2,
    filename: 'blog-thumbnail.png',
    url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
    type: 'image',
    size: 156789,
    dimensions: { width: 1200, height: 800 },
    uploaded_at: '2024-01-12T14:30:00Z',
  },
  {
    id: 3,
    filename: 'podcast-episode-1.mp3',
    url: '/media/podcast-episode-1.mp3',
    type: 'audio',
    size: 15678901,
    uploaded_at: '2024-01-08T09:00:00Z',
  },
  {
    id: 4,
    filename: 'tutorial-video.mp4',
    url: '/media/tutorial-video.mp4',
    type: 'video',
    size: 45678901,
    uploaded_at: '2024-01-05T16:00:00Z',
  },
];

// Removed mockPodcasts - Now using Firebase data
// See src/services/firebasePodcasts.js for podcast data

// Removed mockBooks - Now using Firebase data
// See src/services/firebaseBooks.js for books data

// Removed mockProducts - Now using Firebase data
// See src/services/firebaseProducts.js for products data

export const mockCategories = [
  { id: 1, name: 'Technology', slug: 'technology', description: 'Tech news and trends', color: '#3B82F6', order: 1 },
  { id: 2, name: 'Development', slug: 'development', description: 'Software development topics', color: '#10B981', order: 2 },
  { id: 3, name: 'Design', slug: 'design', description: 'UI/UX and design principles', color: '#F59E0B', order: 3 },
  { id: 4, name: 'Business', slug: 'business', description: 'Business and entrepreneurship', color: '#8B5CF6', order: 4 },
  { id: 5, name: 'Career', slug: 'career', description: 'Career advice and growth', color: '#EF4444', order: 5 },
];

export const mockTags = [
  { id: 1, name: 'React', slug: 'react', post_count: 12 },
  { id: 2, name: 'JavaScript', slug: 'javascript', post_count: 25 },
  { id: 3, name: 'TypeScript', slug: 'typescript', post_count: 8 },
  { id: 4, name: 'Node.js', slug: 'nodejs', post_count: 15 },
  { id: 5, name: 'Python', slug: 'python', post_count: 10 },
  { id: 6, name: 'AI', slug: 'ai', post_count: 6 },
  { id: 7, name: 'Machine Learning', slug: 'machine-learning', post_count: 5 },
  { id: 8, name: 'Backend', slug: 'backend', post_count: 18 },
  { id: 9, name: 'Frontend', slug: 'frontend', post_count: 22 },
  { id: 10, name: 'DevOps', slug: 'devops', post_count: 9 },
];

export const mockStats = {
  totalPosts: 45,
  publishedPosts: 38,
  draftPosts: 7,
  totalComments: 234,
  pendingComments: 12,
  approvedComments: 215,
  spamComments: 7,
  newsletterSubscribers: 1247,
  totalViews: 45678,
  thisMonthViews: 8923,
  viewsGrowth: 15.3,
  subscribersGrowth: 8.7,
};

export const mockSiteSettings = {
  site_title: 'My Awesome Blog',
  site_tagline: 'Thoughts on tech, design, and life',
  contact_email: 'hello@myblog.com',
  timezone: 'America/New_York',
  hero_heading: 'Welcome to My World',
  hero_subheading: 'Exploring ideas at the intersection of technology and humanity',
  about_text: 'I\'m a developer, writer, and creator passionate about building things that matter.',
  social_media: {
    twitter: 'https://twitter.com/myblog',
    linkedin: 'https://linkedin.com/in/myblog',
    github: 'https://github.com/myblog',
    instagram: 'https://instagram.com/myblog',
    youtube: 'https://youtube.com/@myblog',
  },
  newsletter_provider: 'mailchimp',
  newsletter_api_key: '',
  seo_meta_title: 'My Awesome Blog - Tech, Design, and More',
  seo_meta_description: 'A blog about technology, design, development, and life.',
  google_analytics_id: '',
  favicon_url: '/favicon.ico',
};
