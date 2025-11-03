/**
 * Email Service for Newsletter Notifications
 * 
 * Handles sending professional, styled emails to newsletter subscribers
 * using Nodemailer with Gmail SMTP
 */

const nodemailer = require('nodemailer');
const admin = require('firebase-admin');
const { getEmailTemplate } = require('./emailTemplates');
const { addToQueue, processQueue } = require('./emailQueue');

/**
 * Get email settings from Firestore
 * @returns {Promise<Object>} Email settings
 */
const getEmailSettings = async () => {
  try {
    const db = admin.firestore();
    const settingsDoc = await db.collection('site_settings').doc('email_config').get();

    if (!settingsDoc.exists) {
      console.error('Email settings not found in Firestore');
      throw new Error('Email settings not configured. Please configure in Admin Settings > Newsletter.');
    }

    const settings = settingsDoc.data();

    if (!settings.email_user || !settings.email_password) {
      console.error('Email credentials missing in Firestore');
      throw new Error('Email credentials not configured. Please add Gmail address and app password in Admin Settings.');
    }

    return settings;
  } catch (error) {
    console.error('Error fetching email settings:', error);
    throw error;
  }
};

/**
 * Create email transporter
 * Uses Gmail SMTP with app password from Firestore
 * @param {Object} emailSettings - Email settings from Firestore
 */
const createTransporter = (emailSettings) => {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: emailSettings.email_user,
      pass: emailSettings.email_password,
    },
  });
};

/**
 * Get all active newsletter subscribers
 * @returns {Promise<Array>} Array of subscriber emails
 */
const getActiveSubscribers = async () => {
  try {
    const db = admin.firestore();
    const subscribersSnapshot = await db
      .collection('newsletter_subscribers')
      .where('status', '==', 'active')
      .get();
    
    const subscribers = [];
    subscribersSnapshot.forEach((doc) => {
      const data = doc.data();
      subscribers.push({
        email: data.email,
        name: data.name || '',
      });
    });
    
    console.log(`Found ${subscribers.length} active subscribers`);
    return subscribers;
  } catch (error) {
    console.error('Error fetching subscribers:', error);
    throw error;
  }
};

/**
 * Send email to all active subscribers using queue system
 * @param {Object} content - Content data
 * @param {string} content.type - Content type (blog, podcast, book, product)
 * @param {string} content.title - Content title
 * @param {string} content.excerpt - Content excerpt/description
 * @param {string} content.slug - Content slug for URL
 * @param {string} content.featured_image - Featured image URL
 * @param {string} content.author - Author name
 * @param {Object} content.published_at - Firestore Timestamp
 */
const sendNewContentEmail = async (content) => {
  try {
    // Get active subscribers
    const subscribers = await getActiveSubscribers();

    if (subscribers.length === 0) {
      console.log('No active subscribers found');
      return { success: true, queued: 0, message: 'No subscribers' };
    }

    console.log(`Found ${subscribers.length} subscribers. Adding to queue...`);

    // Add all subscribers to queue
    const batchId = await addToQueue(content, subscribers);

    console.log(`✅ Queued ${subscribers.length} emails with batch ID: ${batchId}`);

    // Immediately start processing queue
    console.log('Starting queue processing...');
    const result = await processQueue();

    return {
      success: true,
      queued: subscribers.length,
      batch_id: batchId,
      processing_result: result,
    };
  } catch (error) {
    console.error('Error in sendNewContentEmail:', error);
    throw error;
  }
};

/**
 * Send welcome email to new subscriber
 * @param {string} email - Subscriber email
 * @param {string} name - Subscriber name
 */
const sendWelcomeEmail = async (email, name) => {
  try {
    // Get email settings from Firestore
    const emailSettings = await getEmailSettings();

    const transporter = createTransporter(emailSettings);

    const subject = 'Welcome to Our Newsletter! 🎉';

    // Get sender name from settings or use default
    const senderName = emailSettings.email_sender_name || 'Your Blog';
    
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Welcome!</title>
        </head>
        <body style="margin: 0; padding: 0; font-family: 'Inter', 'Helvetica Neue', Arial, sans-serif; background-color: #f5f2f2;">
          <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f2f2; padding: 40px 20px;">
            <tr>
              <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
                  <!-- Header -->
                  <tr>
                    <td style="background: linear-gradient(135deg, #570021 0%, #8b0033 100%); padding: 40px 30px; text-align: center;">
                      <h1 style="margin: 0; color: #ffffff; font-size: 32px; font-weight: 700;">Welcome! 🎉</h1>
                    </td>
                  </tr>
                  
                  <!-- Content -->
                  <tr>
                    <td style="padding: 40px 30px;">
                      <p style="margin: 0 0 20px; color: #333333; font-size: 16px; line-height: 1.6;">
                        Hi ${name || 'there'},
                      </p>
                      <p style="margin: 0 0 20px; color: #333333; font-size: 16px; line-height: 1.6;">
                        Thank you for subscribing to our newsletter! We're thrilled to have you join our community.
                      </p>
                      <p style="margin: 0 0 20px; color: #333333; font-size: 16px; line-height: 1.6;">
                        You'll receive updates about:
                      </p>
                      <ul style="margin: 0 0 20px; padding-left: 20px; color: #333333; font-size: 16px; line-height: 1.8;">
                        <li>New blog posts and articles</li>
                        <li>Podcast episodes</li>
                        <li>Book releases</li>
                        <li>Exclusive content and insights</li>
                      </ul>
                      <p style="margin: 0 0 30px; color: #333333; font-size: 16px; line-height: 1.6;">
                        Stay tuned for great content!
                      </p>
                      <div style="text-align: center;">
                        <a href="${process.env.SITE_URL || 'https://yourdomain.com'}" 
                           style="display: inline-block; padding: 14px 32px; background-color: #570021; color: #ffffff; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 16px;">
                          Visit Our Website
                        </a>
                      </div>
                    </td>
                  </tr>
                  
                  <!-- Footer -->
                  <tr>
                    <td style="background-color: #f5f2f2; padding: 30px; text-align: center; border-top: 1px solid #e5e5e5;">
                      <p style="margin: 0 0 10px; color: #666666; font-size: 14px;">
                        © ${new Date().getFullYear()} Your Blog Name. All rights reserved.
                      </p>
                      <p style="margin: 0; color: #999999; font-size: 12px;">
                        You're receiving this because you subscribed to our newsletter.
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
    
    const text = `
Welcome to Our Newsletter!

Hi ${name || 'there'},

Thank you for subscribing to our newsletter! We're thrilled to have you join our community.

You'll receive updates about:
- New blog posts and articles
- Podcast episodes
- Book releases
- Exclusive content and insights

Stay tuned for great content!

Visit our website: ${process.env.SITE_URL || 'https://yourdomain.com'}

© ${new Date().getFullYear()} Your Blog Name. All rights reserved.
    `;
    
    await transporter.sendMail({
      from: `"${senderName}" <${emailSettings.email_user}>`,
      to: email,
      subject: subject,
      text: text,
      html: html,
    });
    
    console.log(`Welcome email sent to: ${email}`);
  } catch (error) {
    console.error('Error sending welcome email:', error);
    throw error;
  }
};

module.exports = {
  sendNewContentEmail,
  sendWelcomeEmail,
};

