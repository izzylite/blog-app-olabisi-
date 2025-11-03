import { useState } from 'react';
import { Save } from 'lucide-react';
import { toast } from '../../utils/toast';
import ImageField from './ImageField';

const tabs = [
  { id: 'general', label: 'General' },
  { id: 'homepage', label: 'Homepage' },
  { id: 'about', label: 'About Me' },
  { id: 'social', label: 'Social Media' },
  { id: 'newsletter', label: 'Newsletter' },
  { id: 'seo', label: 'SEO' },
  { id: 'legal', label: 'Legal Pages' },
];

export default function SettingsForm({ settings, onSave, isSaving = false }) {
  const [activeTab, setActiveTab] = useState('general');
  const [formData, setFormData] = useState(settings);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const updateField = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const updateNestedField = (parent, field, value) => {
    setFormData({
      ...formData,
      [parent]: {
        ...formData[parent],
        [field]: value,
      },
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Tabs */}
      <div className="border-b border-gray-200">
        <div className="flex space-x-8 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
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
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        {/* General Settings */}
        {activeTab === 'general' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold mb-4">General Settings</h2>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Site Title *
              </label>
              <input
                type="text"
                value={formData.site_title}
                onChange={(e) => updateField('site_title', e.target.value)}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Site Tagline
              </label>
              <input
                type="text"
                value={formData.site_tagline}
                onChange={(e) => updateField('site_tagline', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Contact Email *
              </label>
              <input
                type="email"
                value={formData.contact_email}
                onChange={(e) => updateField('contact_email', e.target.value)}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Timezone
              </label>
              <select
                value={formData.timezone}
                onChange={(e) => updateField('timezone', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="America/New_York">Eastern Time</option>
                <option value="America/Chicago">Central Time</option>
                <option value="America/Denver">Mountain Time</option>
                <option value="America/Los_Angeles">Pacific Time</option>
                <option value="UTC">UTC</option>
              </select>
            </div>
          </div>
        )}

        {/* Homepage Settings */}
        {activeTab === 'homepage' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold mb-4">Homepage Settings</h2>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Hero Heading
              </label>
              <input
                type="text"
                value={formData.hero_heading || ''}
                onChange={(e) => updateField('hero_heading', e.target.value)}
                placeholder="Living a Life of Purpose"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Hero Subheading
              </label>
              <input
                type="text"
                value={formData.hero_subheading || ''}
                onChange={(e) => updateField('hero_subheading', e.target.value)}
                placeholder="Empowering individuals and organizations..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Professional Roles
              </label>
              <input
                type="text"
                value={formData.hero_roles || ''}
                onChange={(e) => updateField('hero_roles', e.target.value)}
                placeholder="Author | Speaker | Coach | Podcaster | CEO"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <p className="mt-1 text-xs text-gray-500">
                Separate roles with | (pipe) character
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Hero Description
              </label>
              <textarea
                value={formData.hero_description || ''}
                onChange={(e) => updateField('hero_description', e.target.value)}
                rows={3}
                placeholder="Empowering individuals and organizations to discover their purpose..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
              />
            </div>

            <ImageField
              label="Hero Banner Image"
              value={formData.hero_banner_image || ''}
              onChange={(url) => updateField('hero_banner_image', url)}
              helperText="Optional background image for the hero section"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CTA Button Text
                </label>
                <input
                  type="text"
                  value={formData.hero_cta_text || ''}
                  onChange={(e) => updateField('hero_cta_text', e.target.value)}
                  placeholder="Read My Story"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CTA Button Link
                </label>
                <input
                  type="text"
                  value={formData.hero_cta_link || ''}
                  onChange={(e) => updateField('hero_cta_link', e.target.value)}
                  placeholder="/connect"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>
          </div>
        )}

        {/* About Me Settings */}
        {activeTab === 'about' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold mb-4">About Me Settings</h2>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                About Section Heading
              </label>
              <input
                type="text"
                value={formData.about_heading || ''}
                onChange={(e) => updateField('about_heading', e.target.value)}
                placeholder="About Me"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            <ImageField
              label="About Section Image"
              value={formData.about_image || ''}
              onChange={(url) => updateField('about_image', url)}
              helperText="Your profile photo for the About section"
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                About Text
              </label>
              <textarea
                value={formData.about_text || ''}
                onChange={(e) => updateField('about_text', e.target.value)}
                rows={8}
                placeholder="I believe that every person is created with a unique purpose..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  About CTA Text
                </label>
                <input
                  type="text"
                  value={formData.about_cta_text || ''}
                  onChange={(e) => updateField('about_cta_text', e.target.value)}
                  placeholder="Learn More"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  About CTA Link
                </label>
                <input
                  type="text"
                  value={formData.about_cta_link || ''}
                  onChange={(e) => updateField('about_cta_link', e.target.value)}
                  placeholder="/connect"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>

            <div className="border-t pt-6 mt-6">
              <h3 className="text-lg font-semibold mb-4">Connect Page Settings</h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={formData.connect_name || ''}
                    onChange={(e) => updateField('connect_name', e.target.value)}
                    placeholder="Your Name"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Title
                  </label>
                  <input
                    type="text"
                    value={formData.connect_title || ''}
                    onChange={(e) => updateField('connect_title', e.target.value)}
                    placeholder="Author, Speaker, Life Coach & CEO"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>

                <ImageField
                  label="Connect Page Profile Image"
                  value={formData.connect_image || ''}
                  onChange={(url) => updateField('connect_image', url)}
                  helperText="Your profile photo for the Connect page"
                />

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Bio (Connect Page)
                  </label>
                  <textarea
                    value={formData.connect_bio || ''}
                    onChange={(e) => updateField('connect_bio', e.target.value)}
                    rows={6}
                    placeholder="Hi, I'm [Your Name], and I'm passionate about..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Location
                    </label>
                    <input
                      type="text"
                      value={formData.connect_location || ''}
                      onChange={(e) => updateField('connect_location', e.target.value)}
                      placeholder="Los Angeles, CA"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={formData.connect_email || ''}
                      onChange={(e) => updateField('connect_email', e.target.value)}
                      placeholder="hello@example.com"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={formData.connect_phone || ''}
                      onChange={(e) => updateField('connect_phone', e.target.value)}
                      placeholder="+1 (555) 123-4567"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Social Media Settings */}
        {activeTab === 'social' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold mb-4">Social Media</h2>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Twitter URL
              </label>
              <input
                type="url"
                value={formData.social_media?.twitter || ''}
                onChange={(e) => updateNestedField('social_media', 'twitter', e.target.value)}
                placeholder="https://twitter.com/username"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                LinkedIn URL
              </label>
              <input
                type="url"
                value={formData.social_media?.linkedin || ''}
                onChange={(e) => updateNestedField('social_media', 'linkedin', e.target.value)}
                placeholder="https://linkedin.com/in/username"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                GitHub URL
              </label>
              <input
                type="url"
                value={formData.social_media?.github || ''}
                onChange={(e) => updateNestedField('social_media', 'github', e.target.value)}
                placeholder="https://github.com/username"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Instagram URL
              </label>
              <input
                type="url"
                value={formData.social_media?.instagram || ''}
                onChange={(e) => updateNestedField('social_media', 'instagram', e.target.value)}
                placeholder="https://instagram.com/username"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                YouTube URL
              </label>
              <input
                type="url"
                value={formData.social_media?.youtube || ''}
                onChange={(e) => updateNestedField('social_media', 'youtube', e.target.value)}
                placeholder="https://youtube.com/@username"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>
        )}

        {/* Newsletter Settings */}
        {activeTab === 'newsletter' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold mb-4">Newsletter Email Settings</h2>
            <p className="text-sm text-gray-600 mb-4">
              Configure email credentials for sending newsletters to subscribers. We use Gmail SMTP to send emails.
            </p>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <h3 className="text-sm font-semibold text-blue-900 mb-2">📧 Gmail App Password Required</h3>
              <p className="text-sm text-blue-800 mb-2">
                You must use a Gmail App Password, not your regular Gmail password.
              </p>
              <ol className="text-sm text-blue-800 space-y-1 ml-4 list-decimal">
                <li>Enable 2-Factor Authentication on your Google account</li>
                <li>Go to <a href="https://myaccount.google.com/apppasswords" target="_blank" rel="noopener noreferrer" className="underline font-medium">Google App Passwords</a></li>
                <li>Create a new app password for "Mail"</li>
                <li>Copy the 16-character password and paste it below</li>
              </ol>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Gmail Address *
              </label>
              <input
                type="email"
                value={formData.email_user || ''}
                onChange={(e) => updateField('email_user', e.target.value)}
                placeholder="your-email@gmail.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <p className="mt-1 text-xs text-gray-500">
                The Gmail address that will send newsletter emails
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Gmail App Password *
              </label>
              <input
                type="password"
                value={formData.email_password || ''}
                onChange={(e) => updateField('email_password', e.target.value)}
                placeholder="Enter your 16-character app password..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent font-mono text-sm"
              />
              <p className="mt-1 text-xs text-gray-500">
                Your Gmail App Password (not your regular password)
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sender Name
              </label>
              <input
                type="text"
                value={formData.email_sender_name || ''}
                onChange={(e) => updateField('email_sender_name', e.target.value)}
                placeholder="Your Blog Name"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <p className="mt-1 text-xs text-gray-500">
                The name that will appear in the "From" field (e.g., "John's Blog")
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Site URL *
              </label>
              <input
                type="url"
                value={formData.site_url || ''}
                onChange={(e) => updateField('site_url', e.target.value)}
                placeholder="https://bisiolaleye.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <p className="mt-1 text-xs text-gray-500">
                Your website URL (used in email links and templates)
              </p>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-6">
              <h3 className="text-sm font-semibold text-yellow-900 mb-2">⚠️ Gmail Sending Limits</h3>
              <ul className="text-sm text-yellow-800 space-y-1 ml-4 list-disc">
                <li><strong>Free Gmail:</strong> 500 emails per day</li>
                <li><strong>Google Workspace:</strong> 2,000 emails per day</li>
                <li>Emails are sent in batches of 50 with 1-second delays</li>
              </ul>
            </div>
          </div>
        )}

        {/* SEO Settings */}
        {activeTab === 'seo' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold mb-4">SEO Settings</h2>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Meta Title
              </label>
              <input
                type="text"
                value={formData.seo_meta_title}
                onChange={(e) => updateField('seo_meta_title', e.target.value)}
                maxLength={60}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <p className="mt-1 text-xs text-gray-500">
                {formData.seo_meta_title?.length || 0}/60 characters
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Meta Description
              </label>
              <textarea
                value={formData.seo_meta_description}
                onChange={(e) => updateField('seo_meta_description', e.target.value)}
                maxLength={160}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
              />
              <p className="mt-1 text-xs text-gray-500">
                {formData.seo_meta_description?.length || 0}/160 characters
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Google Analytics ID
              </label>
              <input
                type="text"
                value={formData.google_analytics_id}
                onChange={(e) => updateField('google_analytics_id', e.target.value)}
                placeholder="G-XXXXXXXXXX"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent font-mono text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Favicon URL
              </label>
              <input
                type="url"
                value={formData.favicon_url}
                onChange={(e) => updateField('favicon_url', e.target.value)}
                placeholder="/favicon.ico"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>
        )}

        {/* Legal Pages Settings */}
        {activeTab === 'legal' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold mb-4">Legal Pages</h2>
            <p className="text-sm text-gray-600 mb-6">
              Manage your Privacy Policy and Terms of Service content. These pages will be accessible at /privacy and /terms.
            </p>

            {/* Privacy Policy */}
            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-lg font-semibold mb-4">Privacy Policy</h3>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Last Updated Date
                </label>
                <input
                  type="date"
                  value={formData.privacy_policy_last_updated || ''}
                  onChange={(e) => updateField('privacy_policy_last_updated', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
                <p className="mt-1 text-xs text-gray-500">
                  This date will be displayed on the Privacy Policy page
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Privacy Policy Content
                </label>
                <textarea
                  value={formData.privacy_policy_content || ''}
                  onChange={(e) => updateField('privacy_policy_content', e.target.value)}
                  rows={15}
                  placeholder="Enter your privacy policy content here. You can use plain text or basic HTML formatting."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-y font-mono text-sm"
                />
                <p className="mt-1 text-xs text-gray-500">
                  Supports plain text and basic HTML. Use &lt;h2&gt;, &lt;h3&gt;, &lt;p&gt;, &lt;ul&gt;, &lt;ol&gt;, &lt;li&gt;, &lt;strong&gt;, &lt;em&gt; tags.
                </p>
              </div>
            </div>

            {/* Terms of Service */}
            <div className="pt-6">
              <h3 className="text-lg font-semibold mb-4">Terms of Service</h3>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Last Updated Date
                </label>
                <input
                  type="date"
                  value={formData.terms_of_service_last_updated || ''}
                  onChange={(e) => updateField('terms_of_service_last_updated', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
                <p className="mt-1 text-xs text-gray-500">
                  This date will be displayed on the Terms of Service page
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Terms of Service Content
                </label>
                <textarea
                  value={formData.terms_of_service_content || ''}
                  onChange={(e) => updateField('terms_of_service_content', e.target.value)}
                  rows={15}
                  placeholder="Enter your terms of service content here. You can use plain text or basic HTML formatting."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-y font-mono text-sm"
                />
                <p className="mt-1 text-xs text-gray-500">
                  Supports plain text and basic HTML. Use &lt;h2&gt;, &lt;h3&gt;, &lt;p&gt;, &lt;ul&gt;, &lt;ol&gt;, &lt;li&gt;, &lt;strong&gt;, &lt;em&gt; tags.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Save Button */}
      <div className="flex items-center justify-between pt-6 border-t">
        <p className="text-sm text-gray-500">
          Changes are saved automatically to the database
        </p>
        <button
          type="submit"
          disabled={isSaving}
          className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center gap-2"
        >
          {isSaving ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
              Saving...
            </>
          ) : (
            <>
              <Save size={18} />
              Save Settings
            </>
          )}
        </button>
      </div>
    </form>
  );
}
