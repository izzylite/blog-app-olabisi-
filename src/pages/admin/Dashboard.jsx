import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, MessageSquare, Edit } from 'lucide-react';
import DashboardStats from '../../components/admin/DashboardStats';
import EmailQueueStatus from '../../components/admin/EmailQueueStatus';
import { format } from 'date-fns';
import { getDocuments } from '../../services/firebaseDatabase';
import { getAllComments } from '../../services/firebaseComments';
import { getActiveSubscribersCount } from '../../services/firebaseNewsletter';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalPosts: 0,
    publishedPosts: 0,
    draftPosts: 0,
    totalComments: 0,
    newsletterSubscribers: 0,
  });
  const [recentPosts, setRecentPosts] = useState([]);
  const [recentComments, setRecentComments] = useState([]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      // Get posts from Firebase
      const posts = await getDocuments('blog_posts');

      // Get comments from Firebase
      const comments = await getAllComments();

      // Get active subscribers count from Firebase
      const subscribersCount = await getActiveSubscribersCount();

      // Calculate stats
      const publishedPosts = posts.filter((p) => p.status === 'published');
      const draftPosts = posts.filter((p) => p.status === 'draft');

      setStats({
        totalPosts: posts.length,
        publishedPosts: publishedPosts.length,
        draftPosts: draftPosts.length,
        totalComments: comments.length,
        newsletterSubscribers: subscribersCount,
      });

      // Get recent posts (last 5 published)
      const recent = publishedPosts
        .sort((a, b) => {
          const dateA = a.published_at?.toDate?.() || new Date(a.published_at);
          const dateB = b.published_at?.toDate?.() || new Date(b.published_at);
          return dateB - dateA;
        })
        .slice(0, 5);
      setRecentPosts(recent);

      // Get recent comments (last 5)
      const recentCommentsList = comments.slice(0, 5);

      // Enrich with post titles
      const postTitles = {};
      posts.forEach((post) => {
        postTitles[post.id] = post.title;
      });

      const enrichedComments = recentCommentsList.map((comment) => ({
        ...comment,
        post_title: postTitles[comment.post_id] || 'Unknown Post',
      }));

      setRecentComments(enrichedComments);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's what's happening.</p>
        </div>
        <Link
          to="/admin/posts/create"
          className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2"
        >
          <Plus size={20} />
          New Post
        </Link>
      </div>

      {/* Stats */}
      <DashboardStats stats={stats} />

      {/* Email Queue Status */}
      <EmailQueueStatus />

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Posts */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Recent Posts</h2>
            <Link
              to="/admin/posts"
              className="text-sm text-primary hover:underline"
            >
              View all
            </Link>
          </div>
          <div className="divide-y divide-gray-200">
            {recentPosts.map((post) => (
              <div key={post.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start gap-4">
                  {post.featured_image && (
                    <img
                      src={post.featured_image}
                      alt={post.title}
                      className="w-16 h-16 object-cover rounded flex-shrink-0"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-900 mb-1 truncate">
                      {post.title}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      {post.published_at && (
                        <span>
                          {format(
                            post.published_at?.toDate?.() || new Date(post.published_at),
                            'MMM d, yyyy'
                          )}
                        </span>
                      )}
                    </div>
                  </div>
                  <Link
                    to={`/admin/posts/edit/${post.id}`}
                    className="p-2 text-gray-600 hover:text-primary hover:bg-gray-100 rounded transition-colors flex-shrink-0"
                  >
                    <Edit size={18} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
          {recentPosts.length === 0 && (
            <div className="p-12 text-center text-gray-500">
              <p>No recent posts</p>
            </div>
          )}
        </div>

        {/* Recent Comments */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Recent Comments</h2>
            <Link
              to="/admin/comments"
              className="text-sm text-primary hover:underline"
            >
              View all
            </Link>
          </div>
          <div className="divide-y divide-gray-200">
            {recentComments.map((comment) => (
              <div key={comment.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold flex-shrink-0">
                    {comment.author_name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-gray-900">
                        {comment.author_name}
                      </span>
                      <span className="text-xs text-gray-500">
                        {comment.created_at && format(
                          comment.created_at instanceof Date
                            ? comment.created_at
                            : new Date(comment.created_at),
                          'MMM d, yyyy'
                        )}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-1 line-clamp-2">
                      {comment.content}
                    </p>
                    <p className="text-xs text-gray-500">
                      On: {comment.post_title}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {recentComments.length === 0 && (
            <div className="p-12 text-center text-gray-500">
              <MessageSquare size={48} className="mx-auto text-gray-300 mb-3" />
              <p>No comments yet</p>
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            to="/admin/posts/create"
            className="p-4 border-2 border-dashed border-gray-300 rounded-lg text-center hover:border-primary hover:bg-primary/5 transition-colors group"
          >
            <Plus size={32} className="mx-auto text-gray-400 group-hover:text-primary mb-2" />
            <p className="font-medium text-gray-900">Create Post</p>
          </Link>
          <Link
            to="/admin/podcasts"
            className="p-4 border-2 border-dashed border-gray-300 rounded-lg text-center hover:border-primary hover:bg-primary/5 transition-colors group"
          >
            <Plus size={32} className="mx-auto text-gray-400 group-hover:text-primary mb-2" />
            <p className="font-medium text-gray-900">Add Podcast</p>
          </Link>
          <Link
            to="/admin/books"
            className="p-4 border-2 border-dashed border-gray-300 rounded-lg text-center hover:border-primary hover:bg-primary/5 transition-colors group"
          >
            <Plus size={32} className="mx-auto text-gray-400 group-hover:text-primary mb-2" />
            <p className="font-medium text-gray-900">Add Book</p>
          </Link>
          <Link
            to="/admin/media"
            className="p-4 border-2 border-dashed border-gray-300 rounded-lg text-center hover:border-primary hover:bg-primary/5 transition-colors group"
          >
            <Plus size={32} className="mx-auto text-gray-400 group-hover:text-primary mb-2" />
            <p className="font-medium text-gray-900">Upload Media</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
