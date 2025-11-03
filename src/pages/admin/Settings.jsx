import { useState, useEffect } from 'react';
import SettingsForm from '../../components/admin/SettingsForm';
import CategoryManager from '../../components/admin/CategoryManager';
import TagManager from '../../components/admin/TagManager';
import { mockCategories, mockTags } from '../../data/mockData';
import { getSettings, updateSettings } from '../../services/firebaseSettings';
import { toast } from 'react-toastify';
import Loader from '../../components/common/Loader';

const tabs = [
  { id: 'site', label: 'Site Settings' },
  { id: 'categories', label: 'Categories' },
  { id: 'tags', label: 'Tags' },
];

export default function Settings() {
  const [activeTab, setActiveTab] = useState('site');
  const [settings, setSettings] = useState({});
  const [categories, setCategories] = useState(mockCategories);
  const [tags, setTags] = useState(mockTags);
  const [isSaving, setIsSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch settings on mount
  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const data = await getSettings();
      setSettings(data);
    } catch (error) {
      console.error('Error fetching settings:', error);
      toast.error('Failed to load settings');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveSettings = async (newSettings) => {
    setIsSaving(true);
    try {
      await updateSettings(newSettings);
      setSettings(newSettings);
      toast.success('Settings saved successfully');
    } catch (error) {
      console.error('Error saving settings:', error);
      toast.error('Failed to save settings');
    } finally {
      setIsSaving(false);
    }
  };

  // Category handlers
  const handleAddCategory = (categoryData) => {
    const newCategory = {
      id: categories.length + 1,
      ...categoryData,
      order: categories.length + 1,
    };
    setCategories([...categories, newCategory]);
  };

  const handleUpdateCategory = (id, categoryData) => {
    setCategories(
      categories.map((c) => (c.id === id ? { ...c, ...categoryData } : c))
    );
  };

  const handleDeleteCategory = (id) => {
    setCategories(categories.filter((c) => c.id !== id));
  };

  // Tag handlers
  const handleAddTag = (tagName) => {
    const newTag = {
      id: tags.length + 1,
      name: tagName,
      slug: tagName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      post_count: 0,
    };
    setTags([...tags, newTag]);
  };

  const handleDeleteTag = (id) => {
    setTags(tags.filter((t) => t.id !== id));
  };

  const handleMergeTags = (tagIds, targetName) => {
    const totalPosts = tags
      .filter((t) => tagIds.includes(t.id))
      .reduce((sum, t) => sum + t.post_count, 0);

    const mergedTag = {
      id: Math.max(...tags.map((t) => t.id)) + 1,
      name: targetName,
      slug: targetName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      post_count: totalPosts,
    };

    setTags([...tags.filter((t) => !tagIds.includes(t.id)), mergedTag]);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-1">Manage site configuration and content</p>
      </div>

      {/* Main Tabs */}
      <div className="border-b border-gray-200">
        <div className="flex space-x-8 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === 'site' && (
          <SettingsForm
            settings={settings}
            onSave={handleSaveSettings}
            isSaving={isSaving}
          />
        )}

        {activeTab === 'categories' && (
          <div>
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Categories</h2>
              <p className="text-gray-600">
                Organize your posts into categories for better navigation
              </p>
            </div>
            <CategoryManager
              categories={categories}
              onAdd={handleAddCategory}
              onUpdate={handleUpdateCategory}
              onDelete={handleDeleteCategory}
            />
          </div>
        )}

        {activeTab === 'tags' && (
          <div>
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Tags</h2>
              <p className="text-gray-600">
                Add tags to your posts for better discoverability
              </p>
            </div>
            <TagManager
              tags={tags}
              onAdd={handleAddTag}
              onDelete={handleDeleteTag}
              onMerge={handleMergeTags}
            />
          </div>
        )}
      </div>
    </div>
  );
}
