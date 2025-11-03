/**
 * Email Templates for Newsletter Notifications
 * 
 * Professional, responsive email templates matching the app's design system
 * Colors: Primary #570021, Background #f5f2f2, Accent #ff6666
 */

const admin = require('firebase-admin');

/**
 * Format date for email
 * @param {Object} timestamp - Firestore Timestamp
 * @returns {string} Formatted date
 */
const formatDate = (timestamp) => {
  if (!timestamp) return '';
  
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

/**
 * Get content type emoji and label
 * @param {string} type - Content type
 * @returns {Object} Emoji and label
 */
const getContentTypeInfo = (type) => {
  const types = {
    blog: { emoji: '📝', label: 'New Blog Post', color: '#570021' },
    podcast: { emoji: '🎙️', label: 'New Podcast Episode', color: '#570021' },
    book: { emoji: '📚', label: 'New Book Release', color: '#570021' },
    product: { emoji: '🛍️', label: 'New Product', color: '#ff6666' },
  };
  
  return types[type] || types.blog;
};

/**
 * Generate email template based on content type
 * @param {Object} content - Content data
 * @param {string} siteUrl - Site URL from settings
 * @returns {Object} Email subject, HTML, and text
 */
const getEmailTemplate = (content, siteUrl = 'http://bisiolaleye.com') => {
  const { type, title, excerpt, slug, featured_image, author, published_at } = content;
  const typeInfo = getContentTypeInfo(type);
  const contentUrl = `${siteUrl}/${type === 'blog' ? 'blog' : type}/${slug}`;
  const formattedDate = formatDate(published_at);

  // Email subject
  const subject = `${typeInfo.emoji} ${typeInfo.label}: ${title}`;
  
  // HTML email template
  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');
  </style>
</head>
<body style="margin: 0; padding: 0; font-family: 'Inter', 'Helvetica Neue', Arial, sans-serif; background-color: #f5f2f2;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f2f2; padding: 40px 20px;">
    <tr>
      <td align="center">
        <!-- Main Container -->
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
          
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #570021 0%, #8b0033 100%); padding: 30px; text-align: center;">
              <div style="font-size: 48px; margin-bottom: 10px;">${typeInfo.emoji}</div>
              <h2 style="margin: 0; color: #ffffff; font-size: 18px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px;">
                ${typeInfo.label}
              </h2>
            </td>
          </tr>
          
          <!-- Featured Image -->
          ${featured_image ? `
          <tr>
            <td style="padding: 0;">
              <img src="${featured_image}" 
                   alt="${title}" 
                   style="width: 100%; height: auto; display: block; max-height: 300px; object-fit: cover;" />
            </td>
          </tr>
          ` : ''}
          
          <!-- Content -->
          <tr>
            <td style="padding: 40px 30px;">
              <!-- Greeting -->
              <p style="margin: 0 0 20px; color: #666666; font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">
                Hi {name},
              </p>
              
              <!-- Title -->
              <h1 style="margin: 0 0 20px; color: #1a1a1a; font-size: 28px; font-weight: 700; line-height: 1.3;">
                ${title}
              </h1>
              
              <!-- Meta Info -->
              <div style="margin: 0 0 25px; padding-bottom: 25px; border-bottom: 2px solid #f5f2f2;">
                <table cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="padding-right: 20px;">
                      <span style="color: #999999; font-size: 14px;">By</span>
                      <span style="color: #570021; font-size: 14px; font-weight: 600;">${author}</span>
                    </td>
                    <td>
                      <span style="color: #999999; font-size: 14px;">${formattedDate}</span>
                    </td>
                  </tr>
                </table>
              </div>
              
              <!-- Excerpt -->
              <p style="margin: 0 0 30px; color: #333333; font-size: 16px; line-height: 1.7;">
                ${excerpt}
              </p>
              
              <!-- CTA Button -->
              <div style="text-align: center; margin: 30px 0;">
                <a href="${contentUrl}" 
                   style="display: inline-block; padding: 16px 40px; background-color: #570021; color: #ffffff; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 16px; transition: background-color 0.3s;">
                  ${type === 'blog' ? 'Read Full Article' : 
                    type === 'podcast' ? 'Listen Now' : 
                    type === 'book' ? 'Learn More' : 
                    'View Product'} →
                </a>
              </div>
              
              ${content.duration ? `
              <p style="margin: 20px 0 0; color: #666666; font-size: 14px; text-align: center;">
                Duration: ${content.duration}
              </p>
              ` : ''}
              
              ${content.price ? `
              <p style="margin: 20px 0 0; color: #570021; font-size: 20px; font-weight: 700; text-align: center;">
                $${content.price}
              </p>
              ` : ''}
            </td>
          </tr>
          
          <!-- Divider -->
          <tr>
            <td style="padding: 0 30px;">
              <div style="height: 1px; background-color: #e5e5e5;"></div>
            </td>
          </tr>
          
          <!-- Social Links -->
          <tr>
            <td style="padding: 30px; text-align: center;">
              <p style="margin: 0 0 15px; color: #666666; font-size: 14px;">
                Stay connected with us
              </p>
              <table cellpadding="0" cellspacing="0" align="center">
                <tr>
                  <td style="padding: 0 10px;">
                    <a href="${siteUrl}/blog" style="color: #570021; text-decoration: none; font-size: 14px; font-weight: 600;">Blog</a>
                  </td>
                  <td style="padding: 0 10px; color: #cccccc;">|</td>
                  <td style="padding: 0 10px;">
                    <a href="${siteUrl}/podcast" style="color: #570021; text-decoration: none; font-size: 14px; font-weight: 600;">Podcast</a>
                  </td>
                  <td style="padding: 0 10px; color: #cccccc;">|</td>
                  <td style="padding: 0 10px;">
                    <a href="${siteUrl}/books" style="color: #570021; text-decoration: none; font-size: 14px; font-weight: 600;">Books</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="background-color: #f5f2f2; padding: 30px; text-align: center; border-top: 1px solid #e5e5e5;">
              <p style="margin: 0 0 10px; color: #666666; font-size: 14px;">
                © ${new Date().getFullYear()} Your Blog Name. All rights reserved.
              </p>
              <p style="margin: 0 0 15px; color: #999999; font-size: 12px;">
                You're receiving this because you subscribed to our newsletter.
              </p>
              <p style="margin: 0; color: #999999; font-size: 12px;">
                <a href="${siteUrl}/unsubscribe" style="color: #999999; text-decoration: underline;">Unsubscribe</a>
              </p>
            </td>
          </tr>
          
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
  
  // Plain text version
  const text = `
${typeInfo.emoji} ${typeInfo.label}

${title}

By ${author} | ${formattedDate}

${excerpt}

${type === 'blog' ? 'Read the full article' : 
  type === 'podcast' ? 'Listen to the episode' : 
  type === 'book' ? 'Learn more about the book' : 
  'View the product'}: ${contentUrl}

${content.duration ? `Duration: ${content.duration}` : ''}
${content.price ? `Price: $${content.price}` : ''}

---

Stay connected:
Blog: ${siteUrl}/blog
Podcast: ${siteUrl}/podcast
Books: ${siteUrl}/books

© ${new Date().getFullYear()} Your Blog Name. All rights reserved.

You're receiving this because you subscribed to our newsletter.
Unsubscribe: ${siteUrl}/unsubscribe
  `;
  
  return { subject, html, text };
};

module.exports = {
  getEmailTemplate,
};

