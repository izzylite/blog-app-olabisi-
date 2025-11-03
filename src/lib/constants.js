// Application Constants

export const SITE_NAME = import.meta.env.VITE_SITE_NAME || 'Personal Blog';
export const SITE_URL = import.meta.env.VITE_SITE_URL || 'http://localhost:5173';

// Navigation Links
export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Blog', path: '/blog' },
  { name: 'Podcast', path: '/podcast' },
  { name: 'Books', path: '/books' },
  { name: 'Shop', path: '/shop' },
  { name: 'Connect', path: '/connect' },
];

// Social Media Links (to be populated from site settings)
export const SOCIAL_LINKS = {
  linkedin: '',
  instagram: '',
  youtube: '',
  twitter: '',
  amazon: '',
};

// Professional Roles
export const PROFESSIONAL_ROLES = [
  {
    title: 'CEO & Founder',
    description: 'Leading purpose-driven businesses',
    icon: 'Briefcase',
  },
  {
    title: 'Author',
    description: 'Writing books that inspire change',
    icon: 'BookOpen',
  },
  {
    title: 'Life Coach',
    description: 'Empowering individuals to reach their potential',
    icon: 'Heart',
  },
  {
    title: 'Speaker',
    description: 'Delivering impactful messages worldwide',
    icon: 'Mic',
  },
  {
    title: 'Podcast Host',
    description: 'Sharing stories and insights',
    icon: 'Radio',
  },
  {
    title: 'Blogger',
    description: 'Creating content that matters',
    icon: 'PenTool',
  },
];

// Pagination
export const POSTS_PER_PAGE = 9;
export const PODCASTS_PER_PAGE = 12;
export const COMMENTS_PER_PAGE = 10;

// Post Status
export const POST_STATUS = {
  DRAFT: 'draft',
  PUBLISHED: 'published',
  ARCHIVED: 'archived',
};

// Comment Status - DEPRECATED: Comments are now auto-published
// Keeping for backward compatibility with documentation
// export const COMMENT_STATUS = {
//   PENDING: 'pending',
//   APPROVED: 'approved',
//   SPAM: 'spam',
//   TRASH: 'trash',
// };

// File Upload Limits (in bytes)
export const FILE_SIZE_LIMITS = {
  IMAGE: 10 * 1024 * 1024, // 10MB
  AUDIO: 500 * 1024 * 1024, // 500MB
  DOCUMENT: 5 * 1024 * 1024, // 5MB
};

// Image MIME Types
export const IMAGE_MIME_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/gif',
  'image/webp',
];

// Audio MIME Types
export const AUDIO_MIME_TYPES = [
  'audio/mpeg',
  'audio/mp3',
  'audio/wav',
  'audio/ogg',
  'audio/m4a',
];

// Date Formats
export const DATE_FORMATS = {
  FULL: 'MMMM dd, yyyy',
  SHORT: 'MMM dd, yyyy',
  TIME: 'h:mm a',
  FULL_WITH_TIME: 'MMMM dd, yyyy h:mm a',
};

// SEO Defaults
export const SEO_DEFAULTS = {
  TITLE_TEMPLATE: '%s | Personal Blog & Portfolio',
  DESCRIPTION: 'Author, Speaker, Coach, Podcaster - Living a life of purpose',
  OG_IMAGE: '/og-image.jpg',
  TWITTER_HANDLE: '@yourusername',
};

// Reading Time (words per minute)
export const READING_SPEED_WPM = 200;

// Routes
export const ROUTES = {
  HOME: '/',
  BLOG: '/blog',
  BLOG_POST: '/blog/:slug',
  CATEGORY: '/category/:slug',
  TAG: '/tag/:slug',
  PODCAST: '/podcast',
  PODCAST_EPISODE: '/podcast/:slug',
  BOOKS: '/books',
  SHOP: '/shop',
  CONNECT: '/connect',
  ADMIN_LOGIN: '/admin/login',
  ADMIN_DASHBOARD: '/admin',
  ADMIN_POSTS: '/admin/posts',
  ADMIN_CREATE_POST: '/admin/posts/create',
  ADMIN_EDIT_POST: '/admin/posts/edit/:id',
  ADMIN_PODCASTS: '/admin/podcasts',
  ADMIN_BOOKS: '/admin/books',
  ADMIN_PRODUCTS: '/admin/products',
  ADMIN_COMMENTS: '/admin/comments',
  ADMIN_SUBSCRIBERS: '/admin/subscribers',
  ADMIN_MEDIA: '/admin/media',
  ADMIN_SETTINGS: '/admin/settings',
};
