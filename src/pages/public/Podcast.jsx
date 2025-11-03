import { useState, useEffect } from 'react';
import Container from '../../components/layout/Container';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import SEO from '../../components/common/SEO';
import {
  Play,
  Pause,
  Volume2,
  Calendar,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { cn } from '../../services/utils/cn';
import { getPublishedPodcasts } from '../../services/firebasePodcasts';
import { formatDistanceToNow } from 'date-fns';

/**
 * Podcast Page Component
 *
 * Podcast listing page with episode cards and platform links.
 *
 * Features:
 * - Introduction section with podcast description
 * - Subscribe buttons for major platforms
 * - Grid of podcast episode cards
 * - Episode metadata (date, platform links)
 * - Fetches real data from Firebase
 *
 * @example
 * <Route path="/podcast" element={<Podcast />} />
 */

// Podcast Info - Can be moved to site settings later
const PODCAST_INFO = {
  title: 'The Purpose-Driven Podcast',
  description:
    'Join me every week as I share insights, interview inspiring guests, and explore what it means to live with purpose and intention. Whether you\'re an entrepreneur, leader, or someone seeking personal growth, this podcast offers practical wisdom and encouragement for your journey.',
  cover_art: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=600&h=600&fit=crop',
};

/**
 * Platform Link Button Component
 */
const PlatformLink = ({ url, name, color }) => {
  if (!url) return null;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-white font-medium transition-all hover:opacity-90 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2"
      style={{
        backgroundColor: color,
        boxShadow: `0 4px 14px 0 ${color}40`,
      }}
    >
      <ExternalLink className="w-4 h-4" />
      <span>{name}</span>
    </a>
  );
};

/**
 * EpisodeCard Component
 */
const EpisodeCard = ({ episode }) => {
  // Format date
  const formatDate = (date) => {
    if (!date) return 'Unknown date';
    const dateObj = date instanceof Date ? date : new Date(date);
    return dateObj.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  // Get platform links
  const platforms = [
    { url: episode.spotify_url, name: 'Spotify', color: '#1DB954' },
    { url: episode.apple_url, name: 'Apple', color: '#A259FF' },
    { url: episode.youtube_url, name: 'YouTube', color: '#FF0000' },
    { url: episode.google_url, name: 'Google', color: '#4285F4' },
  ].filter(p => p.url);

  return (
    <Card hover padding="none" shadow="md" className="flex flex-col h-full">
      <div className="flex flex-col sm:flex-row gap-4 p-6">
        {/* Cover Art */}
        <div className="flex-shrink-0">
          {episode.cover_image ? (
            <img
              src={episode.cover_image}
              alt={episode.title}
              className="w-full sm:w-32 h-32 rounded-lg object-cover"
            />
          ) : (
            <div className="w-full sm:w-32 h-32 rounded-lg bg-gray-200 flex items-center justify-center">
              <span className="text-gray-400 text-sm">No image</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-grow min-w-0">
          {/* Title */}
          <h3 className="text-xl font-bold text-text-primary mb-3 line-clamp-2">
            {episode.title}
          </h3>

          {/* Description */}
          <p className="text-text-secondary mb-4 line-clamp-3">
            {episode.description}
          </p>

          {/* Metadata */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-text-secondary mb-4">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              <time dateTime={episode.created_at}>
                {formatDate(episode.created_at)}
              </time>
            </div>
          </div>

          {/* Platform Links */}
          {platforms.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {platforms.map((platform) => (
                <a
                  key={platform.name}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-white text-sm font-medium transition-all hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2"
                  style={{ backgroundColor: platform.color }}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{platform.name}</span>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};

const Podcast = () => {
  const [podcasts, setPodcasts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPodcasts = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getPublishedPodcasts();
        setPodcasts(data);
      } catch (err) {
        console.error('Error fetching podcasts:', err);
        setError('Failed to load podcasts. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchPodcasts();
  }, []);

  // Get unique platform links from all podcasts
  const getUniquePlatforms = () => {
    const platforms = [];
    const seen = new Set();

    podcasts.forEach(podcast => {
      if (podcast.spotify_url && !seen.has('spotify')) {
        platforms.push({ name: 'Spotify', url: podcast.spotify_url, color: '#1DB954' });
        seen.add('spotify');
      }
      if (podcast.apple_url && !seen.has('apple')) {
        platforms.push({ name: 'Apple Podcasts', url: podcast.apple_url, color: '#A259FF' });
        seen.add('apple');
      }
      if (podcast.youtube_url && !seen.has('youtube')) {
        platforms.push({ name: 'YouTube', url: podcast.youtube_url, color: '#FF0000' });
        seen.add('youtube');
      }
      if (podcast.google_url && !seen.has('google')) {
        platforms.push({ name: 'Google Podcasts', url: podcast.google_url, color: '#4285F4' });
        seen.add('google');
      }
    });

    return platforms;
  };

  const platforms = getUniquePlatforms();

  return (
    <div className="min-h-screen bg-background-secondary py-12">
      {/* SEO Meta Tags */}
      <SEO
        title="Podcast"
        description="Weekly episodes on purpose-driven living, personal growth, leadership, and faith. Listen to inspiring conversations and practical insights."
        keywords="podcast, personal growth, leadership, faith, purpose, inspiration, self-improvement"
        url="/podcast"
        type="website"
      />

      <Container size="xl">
        {/* Header Section */}
        <div className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Podcast Cover Art */}
            <div className="md:col-span-4 lg:col-span-3">
              <img
                src={PODCAST_INFO.cover_art}
                alt={PODCAST_INFO.title}
                className="w-full max-w-sm mx-auto rounded-2xl shadow-xl"
              />
            </div>

            {/* Podcast Info */}
            <div className="md:col-span-8 lg:col-span-9">
              <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
                {PODCAST_INFO.title}
              </h1>
              <p className="text-xl text-text-secondary mb-6 leading-relaxed">
                {PODCAST_INFO.description}
              </p>

              {/* Subscribe Buttons */}
              {platforms.length > 0 && (
                <div className="flex flex-wrap gap-3">
                  {platforms.map((platform) => (
                    <PlatformLink
                      key={platform.name}
                      url={platform.url}
                      name={platform.name}
                      color={platform.color}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Episodes Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-text-primary mb-2">Latest Episodes</h2>
          <div className="w-20 h-1 bg-accent rounded-full mb-8" />
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-20">
            <Loader size="lg" />
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="text-center py-20">
            <p className="text-red-600 mb-4">{error}</p>
            <Button variant="outline" onClick={() => window.location.reload()}>
              Try Again
            </Button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && podcasts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-text-secondary text-lg">No podcast episodes available yet.</p>
            <p className="text-text-secondary mt-2">Check back soon for new content!</p>
          </div>
        )}

        {/* Episodes Grid */}
        {!loading && !error && podcasts.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {podcasts.map((episode) => (
              <EpisodeCard key={episode.id} episode={episode} />
            ))}
          </div>
        )}
      </Container>
    </div>
  );
};

export default Podcast;
