import { useState, useEffect } from 'react';
import Container from '../../components/layout/Container';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import SEO from '../../components/common/SEO';
import {
  Mail,
  Linkedin,
  Twitter,
  Instagram,
  Youtube,
  Send,
  MapPin,
  Phone,
} from 'lucide-react';
import { cn } from '../../services/utils/cn';
import { getSettings } from '../../services/firebaseSettings';
import { subscribeToNewsletter } from '../../services/firebaseNewsletter';
import { submitContactMessage } from '../../services/firebaseContactMessages';
import Loader from '../../components/common/Loader';
import { toast } from 'react-toastify';

/**
 * Connect Page Component
 *
 * About/Connect page with bio, contact form, social links, and CTAs.
 * Content is dynamically loaded from site settings.
 *
 * Features:
 * - Extended bio section with photo
 * - Contact form with validation
 * - Social media links
 * - Speaking/coaching inquiry section
 * - Newsletter signup
 * - Responsive two-column layout
 *
 * @example
 * <Route path="/connect" element={<Connect />} />
 */
const Connect = () => {
  const [settings, setSettings] = useState({});
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);

  // Fetch settings on mount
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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors = {};

    if (!formData.name.trim()) {
      errors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please enter a valid email';
    }

    if (!formData.subject.trim()) {
      errors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      errors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      errors.message = 'Message must be at least 10 characters';
    }

    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);

    try {
      // Submit message to Firebase
      await submitContactMessage({
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
      });

      // Show success message
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      toast.success('Message sent successfully! I\'ll get back to you soon.');

      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);
    } catch (error) {
      console.error('Error submitting contact form:', error);
      toast.error(error.message || 'Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Extract settings with defaults
  const name = settings.connect_name || 'Your Name';
  const title = settings.connect_title || 'Author, Speaker, Life Coach & CEO';
  const image = settings.connect_image || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&h=600&fit=crop';
  const bio = settings.connect_bio || 'Hi, I\'m passionate about helping people discover their purpose and live with intention.';
  const location = settings.connect_location || 'Los Angeles, CA';
  const email = settings.connect_email || 'hello@example.com';
  const phone = settings.connect_phone || '+1 (555) 123-4567';
  const socialMedia = settings.social_media || {};

  // Split bio into paragraphs
  const bioParagraphs = bio.split('\n').filter(p => p.trim());

  // Build social links from settings
  const socialLinks = [
    socialMedia.linkedin && {
      name: 'LinkedIn',
      url: socialMedia.linkedin,
      icon: Linkedin,
      color: '#0A66C2',
    },
    socialMedia.twitter && {
      name: 'Twitter',
      url: socialMedia.twitter,
      icon: Twitter,
      color: '#1DA1F2',
    },
    socialMedia.instagram && {
      name: 'Instagram',
      url: socialMedia.instagram,
      icon: Instagram,
      color: '#E4405F',
    },
    socialMedia.youtube && {
      name: 'YouTube',
      url: socialMedia.youtube,
      icon: Youtube,
      color: '#FF0000',
    },
  ].filter(Boolean);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-secondary py-12">
      {/* SEO Meta Tags */}
      <SEO
        title="Connect"
        description="Let's connect! Whether you have a question, want to work together, or just want to say hello, feel free to reach out. Available for speaking engagements and coaching."
        keywords="connect, contact, speaking, coaching, collaboration, inquiry, get in touch"
        url="/connect"
        type="website"
      />

      <Container size="xl">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
            Let's Connect
          </h1>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            I'd love to hear from you. Whether you have a question, want to work
            together, or just want to say hello, feel free to reach out.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* Left Column - Bio & Info */}
          <div className="lg:col-span-5">
            {/* Bio Section */}
            <Card shadow="md" padding="lg" className="mb-6">
              {/* Profile Image */}
              <div className="mb-6">
                <img
                  src={image}
                  alt={name}
                  className="w-40 h-40 rounded-full object-cover mx-auto shadow-lg"
                />
              </div>

              {/* Name & Title */}
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-text-primary mb-2">
                  {name}
                </h2>
                <p className="text-lg text-text-secondary">{title}</p>
              </div>

              {/* Bio Text */}
              <div className="space-y-4 text-text-secondary mb-6">
                {bioParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Contact Info */}
              <div className="space-y-3 pt-6 border-t border-gray-200">
                {location && (
                  <div className="flex items-center gap-3 text-text-secondary">
                    <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                    <span>{location}</span>
                  </div>
                )}
                {email && (
                  <div className="flex items-center gap-3 text-text-secondary">
                    <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                    <a
                      href={`mailto:${email}`}
                      className="hover:text-primary transition-colors"
                    >
                      {email}
                    </a>
                  </div>
                )}
                {phone && (
                  <div className="flex items-center gap-3 text-text-secondary">
                    <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                    <a
                      href={`tel:${phone}`}
                      className="hover:text-primary transition-colors"
                    >
                      {phone}
                    </a>
                  </div>
                )}
              </div>
            </Card>

            {/* Social Media Links */}
            {socialLinks.length > 0 && (
              <Card shadow="md" padding="lg">
                <h3 className="text-xl font-bold text-text-primary mb-4">
                  Follow Me
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        'flex items-center justify-center gap-2 px-4 py-3 rounded-lg',
                        'bg-gray-100 text-text-primary font-medium',
                        'hover:text-white transition-all duration-200',
                        'focus:outline-none focus:ring-2 focus:ring-offset-2'
                      )}
                      style={{
                        '--hover-color': social.color,
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = social.color;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '';
                      }}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{social.name}</span>
                    </a>
                  );
                  })}
                </div>
              </Card>
            )}
          </div>

          {/* Right Column - Contact Form */}
          <div className="lg:col-span-7">
            <Card shadow="md" padding="lg">
              <h2 className="text-2xl font-bold text-text-primary mb-6">
                Send Me a Message
              </h2>

              {submitSuccess && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-green-800 font-medium">
                    Thank you for your message! I'll get back to you soon.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Input */}
                <Input
                  label="Your Name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  error={formErrors.name}
                  required
                />

                {/* Email Input */}
                <Input
                  label="Your Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="john@example.com"
                  error={formErrors.email}
                  required
                />

                {/* Subject Input */}
                <Input
                  label="Subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="What's this about?"
                  error={formErrors.subject}
                  required
                />

                {/* Message Textarea */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-text-primary mb-2"
                  >
                    Message
                    <span className="text-red-500 ml-1">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="6"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell me more about what you're looking for..."
                    className={cn(
                      'w-full px-4 py-3 rounded-lg border',
                      'focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
                      'transition-all duration-200',
                      formErrors.message
                        ? 'border-red-500'
                        : 'border-gray-300'
                    )}
                    required
                  />
                  {formErrors.message && (
                    <p className="mt-2 text-sm text-red-600">
                      {formErrors.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  loading={isSubmitting}
                  rightIcon={!isSubmitting && <Send className="w-5 h-5" />}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            </Card>
          </div>
        </div>

        {/* Newsletter Section */}
        <Card shadow="lg" padding="xl" className="text-center">
          <h2 className="text-3xl font-bold text-text-primary mb-4">
            Stay Connected
          </h2>
          <p className="text-lg text-text-secondary mb-8 max-w-2xl mx-auto">
            Join my newsletter to receive weekly insights, exclusive content, and
            updates on new books, podcast episodes, and events.
          </p>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!newsletterEmail) return;

              setIsSubscribing(true);
              try {
                await subscribeToNewsletter({
                  email: newsletterEmail,
                  source: 'connect',
                });
                toast.success('Thank you for subscribing!');
                setNewsletterEmail('');
              } catch (error) {
                toast.error(error.message || 'Failed to subscribe. Please try again.');
              } finally {
                setIsSubscribing(false);
              }
            }}
            className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
          >
            <Input
              type="email"
              placeholder="Enter your email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              disabled={isSubscribing}
              leftIcon={<Mail className="w-5 h-5" />}
              required
              className="flex-grow"
            />
            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={isSubscribing}
              disabled={isSubscribing || !newsletterEmail}
            >
              Subscribe
            </Button>
          </form>
          <p className="text-sm text-text-secondary mt-4">
            No spam, ever. Unsubscribe anytime.
          </p>
        </Card>
      </Container>
    </div>
  );
};

export default Connect;
