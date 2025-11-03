import { useEffect } from 'react';
import {
  Hero,
  RolesSection,
  FeaturedPosts,
  AboutSection,
  NewsletterSignup,
} from '../../components/home';
import SEO from '../../components/common/SEO';
import useSEO from '../../hooks/useSEO';

/**
 * Home Page Component
 *
 * Main landing page for the blog website.
 * Integrates all homepage sections in a cohesive layout:
 * - Hero section with CTA
 * - Professional roles showcase
 * - Featured blog posts
 * - About section preview
 * - Newsletter signup
 *
 * @component
 * @example
 * <Home />
 */
const Home = () => {
  const { seoSettings } = useSEO();

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Prepare SEO data
  const pageTitle = seoSettings.seo_meta_title || `Home | ${seoSettings.site_title}`;
  const pageDescription = seoSettings.seo_meta_description ||
    'Author, Speaker, Coach, Podcaster - Empowering individuals and organizations to discover their purpose and create meaningful impact.';
  const pageUrl = `${window.location.origin}/`;

  return (
    <>
      <SEO
        title={pageTitle}
        description={pageDescription}
        url={pageUrl}
        type="website"
      />
      <main className="min-h-screen">
        {/* Hero Section - Full height with gradient background */}
        <Hero />

        {/* Professional Roles Section */}
        <RolesSection />

        {/* Featured Blog Posts Section */}
        <FeaturedPosts />

        {/* About Preview Section */}
        <AboutSection />

        {/* Newsletter Signup Section */}
        <NewsletterSignup />
      </main>
    </>
  );
};

export default Home;
