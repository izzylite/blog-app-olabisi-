import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import PropTypes from 'prop-types';

/**
 * Google Analytics Component
 * 
 * Integrates Google Analytics 4 (GA4) tracking.
 * Automatically tracks page views on route changes.
 * 
 * @component
 * @example
 * <GoogleAnalytics measurementId="G-XXXXXXXXXX" />
 */
const GoogleAnalytics = ({ measurementId }) => {
  const location = useLocation();

  useEffect(() => {
    // Only load GA if measurement ID is provided
    if (!measurementId || measurementId.trim() === '') {
      return;
    }

    // Check if gtag script is already loaded
    const existingScript = document.querySelector(
      `script[src="https://www.googletagmanager.com/gtag/js?id=${measurementId}"]`
    );

    if (!existingScript) {
      // Load gtag.js script
      const script = document.createElement('script');
      script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
      script.async = true;
      document.head.appendChild(script);

      // Initialize gtag
      window.dataLayer = window.dataLayer || [];
      function gtag() {
        window.dataLayer.push(arguments);
      }
      window.gtag = gtag;
      
      gtag('js', new Date());
      gtag('config', measurementId, {
        send_page_view: false, // We'll manually track page views
      });
    }
  }, [measurementId]);

  // Track page views on route change
  useEffect(() => {
    if (!measurementId || measurementId.trim() === '' || !window.gtag) {
      return;
    }

    // Send page view event
    window.gtag('event', 'page_view', {
      page_path: location.pathname + location.search,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [location, measurementId]);

  return null; // This component doesn't render anything
};

GoogleAnalytics.propTypes = {
  measurementId: PropTypes.string,
};

/**
 * Track custom event
 * @param {string} eventName - Name of the event
 * @param {Object} eventParams - Event parameters
 */
export const trackEvent = (eventName, eventParams = {}) => {
  if (window.gtag) {
    window.gtag('event', eventName, eventParams);
  }
};

/**
 * Track conversion
 * @param {string} conversionId - Conversion ID
 * @param {Object} conversionParams - Conversion parameters
 */
export const trackConversion = (conversionId, conversionParams = {}) => {
  if (window.gtag) {
    window.gtag('event', 'conversion', {
      send_to: conversionId,
      ...conversionParams,
    });
  }
};

export default GoogleAnalytics;

