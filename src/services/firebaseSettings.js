import { doc, getDoc, setDoc, Timestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';

/**
 * Firebase Settings Service
 * 
 * Service for managing site settings in Firebase Firestore
 * Settings are stored as key-value pairs in a single document
 */

const SETTINGS_COLLECTION = 'site_settings';
const SETTINGS_DOC_ID = 'main';
const CACHE_KEY = 'site_settings_cache';
const CACHE_TIMESTAMP_KEY = 'site_settings_cache_timestamp';
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes in milliseconds

/**
 * Get cached settings from localStorage
 * @returns {Object|null} Cached settings or null if not found/expired
 */
const getCachedSettings = () => {
  try {
    const cachedData = localStorage.getItem(CACHE_KEY);
    const cacheTimestamp = localStorage.getItem(CACHE_TIMESTAMP_KEY);

    if (!cachedData || !cacheTimestamp) {
      return null;
    }

    const timestamp = parseInt(cacheTimestamp, 10);
    const now = Date.now();

    // Check if cache is still valid (within CACHE_DURATION)
    if (now - timestamp > CACHE_DURATION) {
      // Cache expired, clear it
      localStorage.removeItem(CACHE_KEY);
      localStorage.removeItem(CACHE_TIMESTAMP_KEY);
      return null;
    }

    return JSON.parse(cachedData);
  } catch (error) {
    console.error('Error reading cached settings:', error);
    return null;
  }
};

/**
 * Save settings to localStorage cache
 * @param {Object} settings - Settings to cache
 */
const setCachedSettings = (settings) => {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(settings));
    localStorage.setItem(CACHE_TIMESTAMP_KEY, Date.now().toString());
  } catch (error) {
    console.error('Error caching settings:', error);
  }
};

/**
 * Clear settings cache
 */
export const clearSettingsCache = () => {
  try {
    localStorage.removeItem(CACHE_KEY);
    localStorage.removeItem(CACHE_TIMESTAMP_KEY);
  } catch (error) {
    console.error('Error clearing settings cache:', error);
  }
};

/**
 * Get all site settings (with caching)
 * @param {boolean} forceRefresh - Force fetch from Firebase, bypassing cache
 * @returns {Promise<Object>} Settings object
 */
export const getSettings = async (forceRefresh = false) => {
  try {
    // Try to get from cache first (unless force refresh)
    if (!forceRefresh) {
      const cachedSettings = getCachedSettings();
      if (cachedSettings) {
        console.log('Using cached settings');

        // Fetch fresh data in background to update cache
        getDoc(doc(db, SETTINGS_COLLECTION, SETTINGS_DOC_ID))
          .then(docSnap => {
            if (docSnap.exists()) {
              const data = docSnap.data();
              const freshSettings = {
                ...data,
                updated_at: data.updated_at?.toDate?.() || data.updated_at,
              };
              setCachedSettings(freshSettings);
            }
          })
          .catch(err => console.error('Background settings refresh failed:', err));

        return cachedSettings;
      }
    }

    // Fetch from Firebase
    const docRef = doc(db, SETTINGS_COLLECTION, SETTINGS_DOC_ID);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const data = docSnap.data();
      const settings = {
        ...data,
        updated_at: data.updated_at?.toDate?.() || data.updated_at,
      };

      // Cache the settings
      setCachedSettings(settings);

      return settings;
    }

    // Return default settings if document doesn't exist
    const defaultSettings = getDefaultSettings();
    setCachedSettings(defaultSettings);
    return defaultSettings;
  } catch (error) {
    console.error('Error fetching settings:', error);

    // Try to return cached settings as fallback
    const cachedSettings = getCachedSettings();
    if (cachedSettings) {
      console.log('Using cached settings as fallback');
      return cachedSettings;
    }

    throw new Error(`Failed to fetch settings: ${error.message}`);
  }
};

/**
 * Update site settings
 * @param {Object} settings - Settings object
 * @returns {Promise<void>}
 */
export const updateSettings = async (settings) => {
  try {
    const docRef = doc(db, SETTINGS_COLLECTION, SETTINGS_DOC_ID);

    await setDoc(docRef, {
      ...settings,
      updated_at: Timestamp.now(),
    }, { merge: true });

    // Also save email settings to a separate document for Cloud Functions
    if (settings.email_user || settings.email_password || settings.email_sender_name || settings.site_url) {
      const emailConfigRef = doc(db, SETTINGS_COLLECTION, 'email_config');
      await setDoc(emailConfigRef, {
        email_user: settings.email_user || '',
        email_password: settings.email_password || '',
        email_sender_name: settings.email_sender_name || 'My Blog',
        site_url: settings.site_url || 'http://bisiolaleye.com',
        updated_at: Timestamp.now(),
      }, { merge: true });
    }

    // Clear cache after updating settings
    clearSettingsCache();
  } catch (error) {
    console.error('Error updating settings:', error);
    throw new Error(`Failed to update settings: ${error.message}`);
  }
};

/**
 * Get a specific setting value
 * @param {string} key - Setting key
 * @returns {Promise<any>} Setting value
 */
export const getSetting = async (key) => {
  try {
    const settings = await getSettings();
    return settings[key];
  } catch (error) {
    console.error(`Error fetching setting ${key}:`, error);
    throw new Error(`Failed to fetch setting: ${error.message}`);
  }
};

/**
 * Update a specific setting
 * @param {string} key - Setting key
 * @param {any} value - Setting value
 * @returns {Promise<void>}
 */
export const updateSetting = async (key, value) => {
  try {
    const docRef = doc(db, SETTINGS_COLLECTION, SETTINGS_DOC_ID);

    await setDoc(docRef, {
      [key]: value,
      updated_at: Timestamp.now(),
    }, { merge: true });

    // Clear cache after updating setting
    clearSettingsCache();
  } catch (error) {
    console.error(`Error updating setting ${key}:`, error);
    throw new Error(`Failed to update setting: ${error.message}`);
  }
};

/**
 * Get default settings
 * @returns {Object} Default settings
 */
export const getDefaultSettings = () => ({
  // General
  site_title: 'My Blog',
  site_tagline: 'Thoughts and insights',
  contact_email: 'hello@myblog.com',
  timezone: 'America/New_York',

  // Homepage
  hero_heading: 'Living a Life of Purpose',
  hero_subheading: 'Empowering individuals and organizations to discover their purpose',
  hero_roles: 'Author | Speaker | Coach | Podcaster | CEO',
  hero_description: 'Empowering individuals and organizations to discover their purpose, live authentically, and create meaningful impact in the world.',
  hero_cta_text: 'Read My Story',
  hero_cta_link: '/connect',
  hero_banner_image: '',

  // About Me
  about_heading: 'About Me',
  about_image: '',
  about_text: 'I believe that every person is created with a unique purpose and calling. My life\'s work is dedicated to helping individuals and organizations discover their purpose, live authentically, and create meaningful impact in the world.',
  about_cta_text: 'Learn More',
  about_cta_link: '/connect',

  // Connect Page
  connect_name: 'Your Name',
  connect_title: 'Author, Speaker, Life Coach & CEO',
  connect_image: '',
  connect_bio: '',
  connect_location: '',
  connect_email: '',
  connect_phone: '',

  // Social Media
  social_media: {
    twitter: '',
    linkedin: '',
    github: '',
    instagram: '',
    youtube: '',
  },

  // Newsletter Email Settings
  email_user: '',
  email_password: '',
  email_sender_name: 'My Blog',
  site_url: 'http://bisiolaleye.com',

  // SEO
  seo_meta_title: '',
  seo_meta_description: '',
  google_analytics_id: '',
  favicon_url: '/favicon.ico',

  // Legal Pages
  privacy_policy_content: '',
  privacy_policy_last_updated: '',
  terms_of_service_content: '',
  terms_of_service_last_updated: '',
});

