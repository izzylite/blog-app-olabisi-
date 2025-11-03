import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Button from '../common/Button';
import Container from '../layout/Container';
import { getSettings } from '../../services/firebaseSettings';

/**
 * Hero Component
 *
 * Full-height hero section with gradient background, main heading,
 * professional roles tagline, intro text, and CTA button.
 * Content is dynamically loaded from site settings.
 *
 * @component
 * @example
 * <Hero />
 */
const Hero = () => {
  const [settings, setSettings] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const data = await getSettings();
        setSettings(data);
      } catch (error) {
        console.error('Error fetching settings:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, []);

  // Show loading state while fetching settings
  if (loading) {
    return (
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary via-primary-dark to-[#3a0018]">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>

        <Container size="lg" className="relative z-10">
          <div className="text-center text-white py-20">
            {/* Loading skeleton */}
            <div className="animate-pulse space-y-6">
              <div className="h-16 bg-white/10 rounded-lg max-w-4xl mx-auto" />
              <div className="h-8 bg-white/10 rounded-lg max-w-2xl mx-auto" />
              <div className="h-6 bg-white/10 rounded-lg max-w-3xl mx-auto" />
              <div className="h-12 bg-white/10 rounded-lg max-w-xs mx-auto mt-10" />
            </div>
          </div>
        </Container>

        {/* Bottom Fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>
    );
  }

  // Default values
  const heading = settings.hero_heading || 'Living a Life of Purpose';
  const roles = settings.hero_roles || 'Author | Speaker | Coach | Podcaster | CEO';
  const description = settings.hero_description || 'Empowering individuals and organizations to discover their purpose, live authentically, and create meaningful impact in the world.';
  const ctaText = settings.hero_cta_text || 'Read My Story';
  const ctaLink = settings.hero_cta_link || '/connect';
  const bannerImage = settings.hero_banner_image;

  // Extract the highlighted word from heading (assumes format: "Text <highlight>")
  const headingParts = heading.split(' ');
  const lastWord = headingParts.pop();
  const mainHeading = headingParts.join(' ');

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary via-primary-dark to-[#3a0018]">
      {/* Background Image Overlay */}
      {bannerImage && (
        <div
          className="absolute inset-0 bg-cover opacity-20"
          style={{
            backgroundImage: `url(${bannerImage})`,
            backgroundPosition: 'center 25%' // Shift image down to avoid header covering face
          }}
        />
      )}

      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <Container size="lg" className="relative z-10">
        <div className="text-center text-white py-20">
          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in">
            {mainHeading}{' '}
            <span className="text-accent">{lastWord}</span>
          </h1>

          {/* Professional Roles Tagline */}
          <p className="text-lg sm:text-xl md:text-2xl mb-8 text-white/90 font-medium">
            {roles}
          </p>

          {/* Introductory Text */}
          <p className="text-base sm:text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed text-white/80">
            {description}
          </p>

          {/* CTA Button */}
          <Link to={ctaLink}>
            <Button
              variant="accent"
              size="lg"
              rightIcon={<ArrowRight className="w-5 h-5" />}
              className="shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              {ctaText}
            </Button>
          </Link>
        </div>
      </Container>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;
