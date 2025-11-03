import { useState } from 'react';
import { Upload, Search, Trash2, Copy, Check, Image as ImageIcon, Music, Video, File, Loader2 } from 'lucide-react';
import { format } from 'date-fns';
import { toast } from '../../utils/toast';
import PropTypes from 'prop-types';

const getFileIcon = (type) => {
  if (type === 'image') return ImageIcon;
  if (type === 'audio') return Music;
  if (type === 'video') return Video;
  return File;
};

const formatFileSize = (bytes) => {
  if (!bytes) return '0 B';
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
};

export default function MediaLibrary({ media, onUpload, onDelete, onSelect, uploading }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [copiedId, setCopiedId] = useState(null);

  const filteredMedia = media.filter((item) => {
    const matchesSearch = item.filename.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || item.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const handleCopyUrl = (url, id) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    toast.success('URL copied to clipboard');
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search files..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
        >
          <option value="all">All Files</option>
          <option value="image">Images</option>
          <option value="audio">Audio</option>
          <option value="video">Videos</option>
        </select>

        <button
          onClick={onUpload}
          disabled={uploading}
          className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {uploading ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Uploading...
            </>
          ) : (
            <>
              <Upload size={18} />
              Upload
            </>
          )}
        </button>
      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredMedia.map((item) => {
          const Icon = getFileIcon(item.type);
          return (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden group hover:shadow-md transition-shadow"
            >
              {/* Preview */}
              <div className="aspect-square bg-gray-100 flex items-center justify-center relative">
                {item.type === 'image' ? (
                  <img
                    src={item.url}
                    alt={item.filename}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Icon size={48} className="text-gray-400" />
                )}

                {/* Overlay actions */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button
                    onClick={() => handleCopyUrl(item.url, item.id)}
                    className="p-2 bg-white rounded-lg hover:bg-gray-100 transition-colors"
                    title="Copy URL"
                  >
                    {copiedId === item.id ? (
                      <Check size={20} className="text-green-600" />
                    ) : (
                      <Copy size={20} className="text-gray-700" />
                    )}
                  </button>
                  {onSelect && (
                    <button
                      onClick={() => onSelect(item)}
                      className="p-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                      title="Select"
                    >
                      <Check size={20} />
                    </button>
                  )}
                  <button
                    onClick={() => {
                      if (window.confirm('Delete this file? This action cannot be undone.')) {
                        onDelete(item.id, item.storage_path);
                      }
                    }}
                    className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                    title="Delete"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>

              {/* Info */}
              <div className="p-3">
                <p className="font-medium text-sm text-gray-900 truncate mb-1">
                  {item.filename}
                </p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{formatFileSize(item.size)}</span>
                  {item.dimensions && (
                    <span>
                      {item.dimensions.width} × {item.dimensions.height}
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  {item.uploaded_at ? (
                    format(
                      item.uploaded_at.toDate ? item.uploaded_at.toDate() : new Date(item.uploaded_at),
                      'MMM d, yyyy'
                    )
                  ) : (
                    'N/A'
                  )}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredMedia.length === 0 && (
        <div className="text-center py-12">
          <ImageIcon size={48} className="mx-auto text-gray-300 mb-3" />
          <p className="text-gray-500 mb-4">
            {searchTerm || typeFilter !== 'all' ? 'No files match your filters' : 'No files uploaded yet'}
          </p>
          <button
            onClick={onUpload}
            disabled={uploading}
            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors inline-flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {uploading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <Upload size={18} />
                Upload Files
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}

MediaLibrary.propTypes = {
  media: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      filename: PropTypes.string.isRequired,
      url: PropTypes.string.isRequired,
      type: PropTypes.string.isRequired,
      size: PropTypes.number,
      storage_path: PropTypes.string,
      uploaded_at: PropTypes.any,
      dimensions: PropTypes.shape({
        width: PropTypes.number,
        height: PropTypes.number,
      }),
    })
  ).isRequired,
  onUpload: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onSelect: PropTypes.func,
  uploading: PropTypes.bool,
};

MediaLibrary.defaultProps = {
  onSelect: null,
  uploading: false,
};
