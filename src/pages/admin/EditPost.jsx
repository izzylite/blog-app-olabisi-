import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Timestamp } from 'firebase/firestore';
import PostEditor from '../../components/admin/PostEditor';
import { toast } from '../../utils/toast';
import Loader from '../../components/common/Loader';
import { getDocument, updateDocument } from '../../services/firebaseDatabase';

export default function EditPost() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    // Fetch post by ID from Firebase
    const fetchPost = async () => {
      try {
        const foundPost = await getDocument('blog_posts', id);

        if (foundPost) {
          setPost(foundPost);
        } else {
          toast.error('Post not found');
          navigate('/admin/posts');
        }
      } catch (error) {
        console.error('Fetch error:', error);
        toast.error('Failed to load post');
        navigate('/admin/posts');
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id, navigate]);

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
      const dataToUpdate = {
        title: postData.title,
        slug: postData.slug,
        excerpt: postData.excerpt,
        content: postData.content,
        featured_image: postData.featured_image,
        status: postData.status,
        published_at: postData.status === 'published'
          ? (postData.published_at ? Timestamp.fromDate(new Date(postData.published_at)) : (post.published_at || Timestamp.now()))
          : null,
        categories: postData.categories || [],
        tags: postData.tags || [],
        seo_title: postData.seo_title,
        seo_description: postData.seo_description,
        seo_keywords: postData.seo_keywords,
      };

      // Update in Firebase
      await updateDocument('blog_posts', id, dataToUpdate);

      toast.success('Post updated successfully!');
      navigate('/admin/posts');
    } catch (error) {
      console.error('Update error:', error);
      toast.error(error.message || 'Failed to update post');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    if (window.confirm('Discard changes?')) {
      navigate('/admin/posts');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader size="large" />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Edit Post</h1>
        <p className="text-gray-600 mt-1">Update your blog post</p>
      </div>

      <PostEditor
        post={post}
        onSave={handleSave}
        onCancel={handleCancel}
        isSaving={isSaving}
      />
    </div>
  );
}
