import { useState } from 'react';
import { Plus, Trash2, Search } from 'lucide-react';
import { toast } from '../../utils/toast';
import Badge from '../common/Badge';
import ConfirmDialog from './ConfirmDialog';

export default function TagManager({ tags, onAdd, onDelete, onMerge }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [newTag, setNewTag] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [deleteConfirm, setDeleteConfirm] = useState({ isOpen: false, tagId: null, tagName: null });
  const [isDeleting, setIsDeleting] = useState(false);

  const filteredTags = tags.filter((tag) =>
    tag.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddTag = (e) => {
    e.preventDefault();
    if (newTag.trim()) {
      onAdd(newTag.trim());
      setNewTag('');
      toast.success('Tag added');
    }
  };

  const handleToggleTag = (tagId) => {
    if (selectedTags.includes(tagId)) {
      setSelectedTags(selectedTags.filter((id) => id !== tagId));
    } else {
      setSelectedTags([...selectedTags, tagId]);
    }
  };

  const handleConfirmDelete = async () => {
    try {
      setIsDeleting(true);
      await onDelete(deleteConfirm.tagId);
      toast.success('Tag deleted');
      setDeleteConfirm({ isOpen: false, tagId: null, tagName: null });
    } catch (error) {
      console.error('Error deleting tag:', error);
      toast.error('Failed to delete tag');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCancelDelete = () => {
    setDeleteConfirm({ isOpen: false, tagId: null, tagName: null });
  };

  const handleMergeTags = () => {
    if (selectedTags.length < 2) {
      toast.error('Select at least 2 tags to merge');
      return;
    }
    const targetTag = window.prompt('Enter the name for merged tag:');
    if (targetTag) {
      onMerge(selectedTags, targetTag);
      setSelectedTags([]);
      toast.success('Tags merged');
    }
  };

  return (
    <div className="space-y-4">
      {/* Add Tag Form */}
      <form onSubmit={handleAddTag} className="flex gap-2">
        <input
          type="text"
          value={newTag}
          onChange={(e) => setNewTag(e.target.value)}
          placeholder="New tag name..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
        />
        <button
          type="submit"
          className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2"
        >
          <Plus size={18} />
          Add Tag
        </button>
      </form>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search tags..."
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
        />
      </div>

      {/* Bulk Actions */}
      {selectedTags.length > 0 && (
        <div className="flex items-center gap-4 p-4 bg-primary/5 border border-primary/20 rounded-lg">
          <span className="text-sm font-medium">
            {selectedTags.length} tag{selectedTags.length > 1 ? 's' : ''} selected
          </span>
          <button
            onClick={handleMergeTags}
            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors text-sm"
          >
            Merge Tags
          </button>
        </div>
      )}

      {/* Tags Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filteredTags.map((tag) => (
          <div
            key={tag.id}
            className={`bg-white rounded-lg shadow-sm border-2 p-4 flex items-center justify-between transition-colors ${
              selectedTags.includes(tag.id)
                ? 'border-primary bg-primary/5'
                : 'border-gray-200'
            }`}
          >
            <label className="flex items-center gap-3 flex-1 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedTags.includes(tag.id)}
                onChange={() => handleToggleTag(tag.id)}
                className="rounded text-primary focus:ring-primary"
              />
              <div className="flex-1">
                <p className="font-medium text-gray-900">{tag.name}</p>
                <p className="text-sm text-gray-500">{tag.post_count} posts</p>
              </div>
            </label>
            <button
              onClick={() => setDeleteConfirm({ isOpen: true, tagId: tag.id, tagName: tag.name })}
              className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded transition-colors ml-2"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>

      {filteredTags.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No tags found</p>
        </div>
      )}

      <ConfirmDialog
        isOpen={deleteConfirm.isOpen}
        title="Delete Tag"
        message={`Are you sure you want to delete "${deleteConfirm.tagName}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
        icon="trash"
        isLoading={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </div>
  );
}
