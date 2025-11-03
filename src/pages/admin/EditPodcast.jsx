import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { getPodcastById, updatePodcast } from '../../services/firebasePodcasts';
import { toast } from 'react-toastify';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import ImageField from '../../components/admin/ImageField';

/**
 * EditPodcast Component
 * 
 * Admin page for editing existing podcast episodes
 */
const EditPodcast = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    cover_image: '',
    spotify_url: '',
    apple_url: '',
    youtube_url: '',
    google_url: '',
    status: 'draft',
  });

  // Fetch podcast data
  useEffect(() => {
    const fetchPodcast = async () => {
      try {
        setLoading(true);
        const podcast = await getPodcastById(id);
        setFormData({
          title: podcast.title || '',
          description: podcast.description || '',
          cover_image: podcast.cover_image || '',
          spotify_url: podcast.spotify_url || '',
          apple_url: podcast.apple_url || '',
          youtube_url: podcast.youtube_url || '',
          google_url: podcast.google_url || '',
          status: podcast.status || 'draft',
        });
      } catch (error) {
        console.error('Error fetching podcast:', error);
        toast.error('Failed to load podcast');
        navigate('/admin/podcasts');
      } finally {
        setLoading(false);
      }
    };

    fetchPodcast();
  }, [id, navigate]);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle submit
  const handleSubmit = async (e, status = 'draft') => {
    e.preventDefault();

    // Validation
    if (!formData.title.trim()) {
      toast.error('Please enter a title');
      return;
    }

    if (!formData.description.trim()) {
      toast.error('Please enter a description');
      return;
    }

    // At least one platform URL is required
    if (!formData.spotify_url && !formData.apple_url && !formData.youtube_url && !formData.google_url) {
      toast.error('Please provide at least one platform link');
      return;
    }

    try {
      setSaving(true);

      // Prepare podcast data
      const podcastData = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        cover_image: formData.cover_image || null,
        spotify_url: formData.spotify_url.trim() || null,
        apple_url: formData.apple_url.trim() || null,
        youtube_url: formData.youtube_url.trim() || null,
        google_url: formData.google_url.trim() || null,
        status,
      };

      // Update in Firebase
      await updatePodcast(id, podcastData);

      toast.success(`Podcast ${status === 'published' ? 'published' : 'updated'} successfully!`);
      navigate('/admin/podcasts');
    } catch (error) {
      console.error('Error updating podcast:', error);
      toast.error('Failed to update podcast. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/admin/podcasts')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Edit Podcast</h1>
            <p className="text-gray-600 mt-1">Update podcast episode details</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={(e) => handleSubmit(e, formData.status)} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-6">
        {/* Title */}
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
            Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter podcast title"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            disabled={saving}
          />
        </div>

        {/* Description */}
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
            Description <span className="text-red-500">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter podcast description"
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
            disabled={saving}
          />
        </div>

        {/* Cover Image */}
        <ImageField
          label="Cover Image"
          value={formData.cover_image}
          onChange={(url) => setFormData({ ...formData, cover_image: url })}
          helperText="Select or upload a cover image for the podcast episode (recommended: 1400x1400px)"
        />

        {/* Platform Links */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Platform Links</h3>
          <p className="text-sm text-gray-600">Add at least one platform link</p>

          {/* Spotify */}
          <div>
            <label htmlFor="spotify_url" className="block text-sm font-medium text-gray-700 mb-2">
              Spotify URL
            </label>
            <input
              type="url"
              id="spotify_url"
              name="spotify_url"
              value={formData.spotify_url}
              onChange={handleChange}
              placeholder="https://open.spotify.com/episode/..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              disabled={saving}
            />
          </div>

          {/* Apple Podcasts */}
          <div>
            <label htmlFor="apple_url" className="block text-sm font-medium text-gray-700 mb-2">
              Apple Podcasts URL
            </label>
            <input
              type="url"
              id="apple_url"
              name="apple_url"
              value={formData.apple_url}
              onChange={handleChange}
              placeholder="https://podcasts.apple.com/..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              disabled={saving}
            />
          </div>

          {/* YouTube */}
          <div>
            <label htmlFor="youtube_url" className="block text-sm font-medium text-gray-700 mb-2">
              YouTube URL
            </label>
            <input
              type="url"
              id="youtube_url"
              name="youtube_url"
              value={formData.youtube_url}
              onChange={handleChange}
              placeholder="https://youtube.com/watch?v=..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              disabled={saving}
            />
          </div>

          {/* Google Podcasts */}
          <div>
            <label htmlFor="google_url" className="block text-sm font-medium text-gray-700 mb-2">
              Google Podcasts URL
            </label>
            <input
              type="url"
              id="google_url"
              name="google_url"
              value={formData.google_url}
              onChange={handleChange}
              placeholder="https://podcasts.google.com/..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              disabled={saving}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-6 border-t border-gray-200">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate('/admin/podcasts')}
            disabled={saving}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={(e) => handleSubmit(e, 'draft')}
            disabled={saving}
            loading={saving && formData.status === 'draft'}
            leftIcon={<Save size={18} />}
          >
            Save as Draft
          </Button>
          <Button
            type="button"
            variant="primary"
            onClick={(e) => handleSubmit(e, 'published')}
            disabled={saving}
            loading={saving && formData.status === 'published'}
          >
            Publish
          </Button>
        </div>
      </form>
    </div>
  );
};

export default EditPodcast;

