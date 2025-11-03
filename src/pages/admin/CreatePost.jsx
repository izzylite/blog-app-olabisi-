import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Timestamp } from 'firebase/firestore';
import PostEditor from '../../components/admin/PostEditor';
import { toast } from '../../utils/toast';
import { addDocument } from '../../services/firebaseDatabase';

export default function CreatePost() {
  const [isSaving, setIsSaving] = useState(false);
  const navigate = useNavigate();

  const handleSave = async (postData) => {
    setIsSaving(true);

    try {
      // Validate required fields
      if (!postData.title || !postData.content) {
        toast.error('Title and content are required');
        setIsSaving(false);
        return;
      }

      // Prepare data for Firebase
      const dataToSave = {
        title: postData.title,
        slug: postData.slug,
        excerpt: postData.excerpt,
        content: postData.content,
        featured_image: postData.featured_image,
        status: postData.status,
        published_at: postData.status === 'published'
          ? (postData.published_at ? Timestamp.fromDate(new Date(postData.published_at)) : Timestamp.now())
          : null,
        categories: postData.categories || [],
        tags: postData.tags || [],
        seo_title: postData.seo_title,
        seo_description: postData.seo_description,
        seo_keywords: postData.seo_keywords,
        views: 0,
      };

      // Save to Firebase
      await addDocument('blog_posts', dataToSave);

      const action = postData.status === 'published' ? 'published' : 'saved as draft';
      toast.success(`Post ${action} successfully!`);

      // Redirect to manage posts
      navigate('/admin/posts');
    } catch (error) {
      console.error('Save error:', error);
      toast.error(error.message || 'Failed to save post');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    if (window.confirm('Discard changes?')) {
      navigate('/admin/posts');
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Create New Post</h1>
        <p className="text-gray-600 mt-1">Write and publish a new blog post</p>
      </div>

      <PostEditor
        post={null}
        onSave={handleSave}
        onCancel={handleCancel}
        isSaving={isSaving}
      />
    </div>
  );
}
