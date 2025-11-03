import PropTypes from 'prop-types';
import { Facebook, Twitter, Linkedin, Link2, Mail } from 'lucide-react';
import { cn } from '../../services/utils/cn';

/**
 * SocialShare Component
 *
 * Displays social media share buttons for blog posts.
 * Supports Facebook, Twitter, LinkedIn, Email, and Copy Link.
 *
 * @param {Object} props - Component props
 * @param {string} props.url - Post URL to share
 * @param {string} props.title - Post title
 * @param {string} props.description - Post description
 * @param {string} props.layout - Layout style: 'horizontal' | 'vertical'
 * @param {boolean} props.showLabels - Show button labels
 * @param {string} props.className - Additional CSS classes
 *
 * @example
 * <SocialShare
 *   url={postUrl}
 *   title={postTitle}
 *   description={postExcerpt}
 *   layout="horizontal"
 * />
 */
const SocialShare = ({
  url,
  title,
  description = '',
  layout = 'horizontal',
  showLabels = true,
  className = '',
}) => {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const encodedDescription = encodeURIComponent(description);

  const shareLinks = [
    {
      name: 'Twitter',
      icon: Twitter,
      url: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      color: 'hover:bg-[#1DA1F2] hover:text-white',
      ariaLabel: 'Share on Twitter',
    },
    {
      name: 'Facebook',
      icon: Facebook,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      color: 'hover:bg-[#1877F2] hover:text-white',
      ariaLabel: 'Share on Facebook',
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      color: 'hover:bg-[#0A66C2] hover:text-white',
      ariaLabel: 'Share on LinkedIn',
    },
    {
      name: 'Email',
      icon: Mail,
      url: `mailto:?subject=${encodedTitle}&body=${encodedDescription}%0A%0A${encodedUrl}`,
      color: 'hover:bg-gray-700 hover:text-white',
      ariaLabel: 'Share via Email',
    },
  ];

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      alert('Link copied to clipboard!');
    } catch (err) {
      console.error('Failed to copy link:', err);
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = url;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand('copy');
        alert('Link copied to clipboard!');
      } catch (err) {
        alert('Failed to copy link');
      }
      document.body.removeChild(textArea);
    }
  };

  const buttonBaseClasses = cn(
    'inline-flex items-center justify-center gap-2',
    'px-4 py-2.5 rounded-lg',
    'bg-gray-100 text-gray-700',
    'transition-all duration-200',
    'focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2',
    layout === 'vertical' ? 'w-full' : ''
  );

  return (
    <div
      className={cn(
        'flex gap-2',
        layout === 'vertical' ? 'flex-col' : 'flex-wrap',
        className
      )}
    >
      {shareLinks.map((link) => {
        const Icon = link.icon;
        return (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonBaseClasses, link.color)}
            aria-label={link.ariaLabel}
          >
            <Icon className="w-5 h-5" aria-hidden="true" />
            {showLabels && <span className="font-medium">{link.name}</span>}
          </a>
        );
      })}

      {/* Copy Link Button */}
      <button
        onClick={handleCopyLink}
        className={cn(
          buttonBaseClasses,
          'hover:bg-primary hover:text-white'
        )}
        aria-label="Copy link to clipboard"
      >
        <Link2 className="w-5 h-5" aria-hidden="true" />
        {showLabels && <span className="font-medium">Copy Link</span>}
      </button>
    </div>
  );
};

SocialShare.propTypes = {
  url: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
  layout: PropTypes.oneOf(['horizontal', 'vertical']),
  showLabels: PropTypes.bool,
  className: PropTypes.string,
};

export default SocialShare;
