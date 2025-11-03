import { useState, useEffect } from 'react';
import { getSettings } from '../services/firebaseSettings';

/**
 * Custom hook to fetch SEO settings from Firebase
 * 
 * @returns {Object} SEO settings and loading state
 * @example
 * const { seoSettings, loading } = useSEO();
 */
const useSEO = () => {
  const [seoSettings, setSeoSettings] = useState({
    seo_meta_title: '',
    seo_meta_description: '',
    google_analytics_id: '',
    favicon_url: '/favicon.ico',
    site_title: 'My Blog',
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSEOSettings = async () => {
      try {
        const settings = await getSettings();
        setSeoSettings({
          seo_meta_title: settings.seo_meta_title || '',
          seo_meta_description: settings.seo_meta_description || '',
          google_analytics_id: settings.google_analytics_id || '',
          favicon_url: settings.favicon_url || '/favicon.ico',
          site_title: settings.site_title || 'My Blog',
        });
      } catch (error) {
        console.error('Error fetching SEO settings:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSEOSettings();
  }, []);

  return { seoSettings, loading };
};

export default useSEO;

