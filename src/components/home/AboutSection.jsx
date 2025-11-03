import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Button from '../common/Button';
import Container from '../layout/Container';
import { getSettings } from '../../services/firebaseSettings';

/**
 * AboutSection Component
 *
 * Preview section about the author with two-column layout.
 * Left column contains text content, right column displays an image.
 * Content is dynamically loaded from site settings.
 *
 * @component
 * @example
 * <AboutSection />
 */
const AboutSection = () => {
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
      <section className="section-padding bg-background">
        <Container size="xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Text Content - Left Column */}
            <div className="order-2 lg:order-1">
              <div className="animate-pulse space-y-4">
                <div className="h-10 bg-gray-200 rounded-lg max-w-xs" />
                <div className="h-4 bg-gray-200 rounded-lg" />
                <div className="h-4 bg-gray-200 rounded-lg" />
                <div className="h-4 bg-gray-200 rounded-lg max-w-md" />
                <div className="h-12 bg-gray-200 rounded-lg max-w-xs mt-8" />
              </div>
            </div>

            {/* Image - Right Column */}
            <div className="order-1 lg:order-2">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-primary to-primary-dark animate-pulse" />
            </div>
          </div>
        </Container>
      </section>
    );
  }

  // Default values
  const heading = settings.about_heading || 'About Me';
  const aboutText = settings.about_text || 'I believe that every person is created with a unique purpose and calling. My life\'s work is dedicated to helping individuals and organizations discover their purpose, live authentically, and create meaningful impact in the world.';
  const ctaText = settings.about_cta_text || 'Learn More';
  const ctaLink = settings.about_cta_link || '/connect';
  const aboutImage = settings.about_image;

  // Split text into paragraphs (by double newline or single newline)
  const paragraphs = aboutText.split('\n').filter(p => p.trim());

  return (
    <section className="section-padding bg-background">
      <Container size="xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content - Left Column */}
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-6">
              {heading}
            </h2>

            <div className="space-y-4 text-text-secondary leading-relaxed">
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* CTA Button */}
            <div className="mt-8">
              <Link to={ctaLink}>
                <Button
                  variant="primary"
                  size="lg"
                  rightIcon={<ArrowRight className="w-5 h-5" />}
                >
                  {ctaText}
                </Button>
              </Link>
            </div>
          </div>

          {/* Image - Right Column */}
          <div className="order-1 lg:order-2">
            <div className="relative">
              {/* Image */}
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center">
                {aboutImage ? (
                  <img
                    src={aboutImage}
                    alt={heading}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-white/20 text-9xl font-bold">AP</div>
                )}
              </div>

              {/* Decorative Elements */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent rounded-full opacity-20 blur-2xl -z-10" />
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary rounded-full opacity-20 blur-2xl -z-10" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default AboutSection;
