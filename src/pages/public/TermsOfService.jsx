import { useEffect, useState } from 'react';
import { Container } from '@/components/layout';
import SEO from '@/components/common/SEO';
import Loader from '@/components/common/Loader';
import { getSettings } from '@/services/firebaseSettings';
import useSEO from '@/hooks/useSEO';

/**
 * Terms of Service Page
 * 
 * Displays the terms of service content from admin settings
 * 
 * @component
 * @example
 * <TermsOfService />
 */
const TermsOfService = () => {
  const { seoSettings } = useSEO();
  const [content, setContent] = useState('');
  const [lastUpdated, setLastUpdated] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTermsOfService = async () => {
      try {
        const settings = await getSettings();
        setContent(settings.terms_of_service_content || '');
        setLastUpdated(settings.terms_of_service_last_updated || '');
      } catch (error) {
        console.error('Error fetching terms of service:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTermsOfService();
    window.scrollTo(0, 0);
  }, []);

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  // Prepare SEO data
  const pageTitle = `Terms of Service | ${seoSettings.site_title}`;
  const pageDescription = 'Read our terms of service to understand the rules and regulations for using our website.';
  const pageUrl = `${window.location.origin}/terms`;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader size="lg" />
      </div>
    );
  }

  return (
    <>
      <SEO
        title={pageTitle}
        description={pageDescription}
        url={pageUrl}
        type="website"
      />
      <main className="min-h-screen bg-background py-12">
        <Container size="md" padding="md">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-4">
              Terms of Service
            </h1>
            {lastUpdated && (
              <p className="text-gray-600">
                Last Updated: <time dateTime={lastUpdated}>{formatDate(lastUpdated)}</time>
              </p>
            )}
          </div>

          {/* Content */}
          {content ? (
            <div 
              className="prose prose-lg max-w-none
                prose-headings:font-heading prose-headings:text-primary
                prose-h2:text-2xl prose-h2:font-bold prose-h2:mt-8 prose-h2:mb-4
                prose-h3:text-xl prose-h3:font-semibold prose-h3:mt-6 prose-h3:mb-3
                prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-4
                prose-ul:list-disc prose-ul:ml-6 prose-ul:mb-4
                prose-ol:list-decimal prose-ol:ml-6 prose-ol:mb-4
                prose-li:text-gray-700 prose-li:mb-2
                prose-strong:text-gray-900 prose-strong:font-semibold
                prose-em:text-gray-700
                prose-a:text-primary prose-a:underline hover:prose-a:text-primary/80"
              dangerouslySetInnerHTML={{ __html: content }}
            />
          ) : (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
              <p className="text-gray-600 mb-4">
                Terms of Service content has not been set yet.
              </p>
              <p className="text-sm text-gray-500">
                Please contact the site administrator to add terms of service content.
              </p>
            </div>
          )}

          {/* Back to Home Link */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <a
              href="/"
              className="text-primary hover:text-primary/80 font-medium inline-flex items-center gap-2 transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              Back to Home
            </a>
          </div>
        </Container>
      </main>
    </>
  );
};

export default TermsOfService;

