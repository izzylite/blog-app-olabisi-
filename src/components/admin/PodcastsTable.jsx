import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { Edit, Trash2, ExternalLink } from 'lucide-react';
import { format } from 'date-fns';

/**
 * PodcastsTable Component
 * 
 * Table component for displaying podcasts in admin dashboard
 */
const PodcastsTable = ({ podcasts, onDelete }) => {
  const formatDate = (date) => {
    if (!date) return 'N/A';
    try {
      const dateObj = date instanceof Date ? date : new Date(date);
      return format(dateObj, 'MMM d, yyyy');
    } catch (error) {
      return 'Invalid date';
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      published: 'bg-green-100 text-green-800',
      draft: 'bg-yellow-100 text-yellow-800',
    };

    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${styles[status] || 'bg-gray-100 text-gray-800'}`}>
        {status || 'draft'}
      </span>
    );
  };

  return (
    <div className="overflow-x-auto">
      {/* Desktop Table */}
      <table className="hidden md:table w-full">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Episode
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Title
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Platform
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Status
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Created
            </th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {podcasts.map((podcast) => (
            <tr key={podcast.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  {podcast.cover_image ? (
                    <img
                      src={podcast.cover_image}
                      alt={podcast.title}
                      className="w-12 h-12 rounded object-cover"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded bg-gray-200 flex items-center justify-center">
                      <span className="text-gray-400 text-xs">No image</span>
                    </div>
                  )}
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="text-sm font-medium text-gray-900 max-w-xs truncate">
                  {podcast.title}
                </div>
                <div className="text-sm text-gray-500 max-w-xs truncate">
                  {podcast.description}
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex gap-2">
                  {podcast.spotify_url && (
                    <a
                      href={podcast.spotify_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-green-600 hover:text-green-700"
                      title="Spotify"
                    >
                      <ExternalLink size={16} />
                    </a>
                  )}
                  {podcast.apple_url && (
                    <a
                      href={podcast.apple_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-purple-600 hover:text-purple-700"
                      title="Apple Podcasts"
                    >
                      <ExternalLink size={16} />
                    </a>
                  )}
                  {podcast.youtube_url && (
                    <a
                      href={podcast.youtube_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-red-600 hover:text-red-700"
                      title="YouTube"
                    >
                      <ExternalLink size={16} />
                    </a>
                  )}
                  {podcast.google_url && (
                    <a
                      href={podcast.google_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-700"
                      title="Google Podcasts"
                    >
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                {getStatusBadge(podcast.status)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {formatDate(podcast.created_at)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <div className="flex items-center justify-end gap-2">
                  <Link
                    to={`/admin/podcasts/edit/${podcast.id}`}
                    className="text-primary hover:text-primary/80"
                  >
                    <Edit size={18} />
                  </Link>
                  <button
                    onClick={() => onDelete(podcast.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-4 p-4">
        {podcasts.map((podcast) => (
          <div key={podcast.id} className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-start gap-3 mb-3">
              {podcast.cover_image ? (
                <img
                  src={podcast.cover_image}
                  alt={podcast.title}
                  className="w-16 h-16 rounded object-cover flex-shrink-0"
                />
              ) : (
                <div className="w-16 h-16 rounded bg-gray-200 flex items-center justify-center flex-shrink-0">
                  <span className="text-gray-400 text-xs">No image</span>
                </div>
              )}
              <div className="flex-grow min-w-0">
                <h3 className="font-medium text-gray-900 truncate">{podcast.title}</h3>
                <p className="text-sm text-gray-500 truncate">{podcast.description}</p>
                <div className="mt-2">{getStatusBadge(podcast.status)}</div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-gray-200">
              <div className="flex gap-2">
                {podcast.spotify_url && (
                  <a
                    href={podcast.spotify_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-600"
                    title="Spotify"
                  >
                    <ExternalLink size={16} />
                  </a>
                )}
                {podcast.apple_url && (
                  <a
                    href={podcast.apple_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-600"
                    title="Apple Podcasts"
                  >
                    <ExternalLink size={16} />
                  </a>
                )}
                {podcast.youtube_url && (
                  <a
                    href={podcast.youtube_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-red-600"
                    title="YouTube"
                  >
                    <ExternalLink size={16} />
                  </a>
                )}
                {podcast.google_url && (
                  <a
                    href={podcast.google_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600"
                    title="Google Podcasts"
                  >
                    <ExternalLink size={16} />
                  </a>
                )}
              </div>
              <div className="flex items-center gap-3">
                <Link
                  to={`/admin/podcasts/edit/${podcast.id}`}
                  className="text-primary hover:text-primary/80"
                >
                  <Edit size={18} />
                </Link>
                <button
                  onClick={() => onDelete(podcast.id)}
                  className="text-red-600 hover:text-red-700"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>

            <div className="text-xs text-gray-500 mt-2">
              Created: {formatDate(podcast.created_at)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

PodcastsTable.propTypes = {
  podcasts: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      description: PropTypes.string,
      cover_image: PropTypes.string,
      spotify_url: PropTypes.string,
      apple_url: PropTypes.string,
      youtube_url: PropTypes.string,
      google_url: PropTypes.string,
      status: PropTypes.string,
      created_at: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.instanceOf(Date),
        PropTypes.object,
      ]),
    })
  ).isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default PodcastsTable;

