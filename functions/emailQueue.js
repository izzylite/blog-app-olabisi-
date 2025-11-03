/**
 * Email Queue Service
 * 
 * Handles email queuing and rate limiting to work within Gmail's daily sending limits
 * - Free Gmail: 500 emails/day
 * - Google Workspace: 2,000 emails/day
 */

const admin = require('firebase-admin');
const nodemailer = require('nodemailer');

/**
 * Get email settings from Firestore
 */
const getEmailSettings = async () => {
  const db = admin.firestore();
  const settingsDoc = await db.collection('site_settings').doc('email_config').get();
  
  if (!settingsDoc.exists) {
    throw new Error('Email settings not configured');
  }
  
  const settings = settingsDoc.data();
  
  if (!settings.email_user || !settings.email_password) {
    throw new Error('Email credentials not configured');
  }
  
  return settings;
};

/**
 * Create email transporter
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
 * Get or create daily email stats
 * @returns {Promise<Object>} Stats object with sent count and limit
 */
const getDailyStats = async () => {
  const db = admin.firestore();
  const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
  const statsRef = db.collection('email_stats').doc(today);
  const statsDoc = await statsRef.get();
  
  if (statsDoc.exists) {
    return { id: today, ...statsDoc.data() };
  }
  
  // Create new stats for today
  const newStats = {
    date: today,
    sent_count: 0,
    failed_count: 0,
    daily_limit: 500, // Default to free Gmail limit
    created_at: admin.firestore.FieldValue.serverTimestamp(),
  };
  
  await statsRef.set(newStats);
  return { id: today, ...newStats };
};

/**
 * Check if we can send more emails today
 * @returns {Promise<Object>} { canSend: boolean, remaining: number }
 */
const checkDailyLimit = async () => {
  const stats = await getDailyStats();
  const remaining = stats.daily_limit - stats.sent_count;
  
  return {
    canSend: remaining > 0,
    remaining: remaining,
    sent: stats.sent_count,
    limit: stats.daily_limit,
  };
};

/**
 * Increment sent email count
 */
const incrementSentCount = async () => {
  const db = admin.firestore();
  const today = new Date().toISOString().split('T')[0];
  const statsRef = db.collection('email_stats').doc(today);
  
  await statsRef.update({
    sent_count: admin.firestore.FieldValue.increment(1),
  });
};

/**
 * Increment failed email count
 */
const incrementFailedCount = async () => {
  const db = admin.firestore();
  const today = new Date().toISOString().split('T')[0];
  const statsRef = db.collection('email_stats').doc(today);
  
  await statsRef.update({
    failed_count: admin.firestore.FieldValue.increment(1),
  });
};

/**
 * Add emails to queue
 * @param {Object} content - Content data (blog post, podcast, etc.)
 * @param {Array} subscribers - Array of subscriber objects
 * @returns {Promise<string>} Queue batch ID
 */
const addToQueue = async (content, subscribers) => {
  const db = admin.firestore();
  const batchId = `${content.type}_${content.slug}_${Date.now()}`;
  
  console.log(`Adding ${subscribers.length} emails to queue with batch ID: ${batchId}`);
  
  // Create queue items in batches (Firestore batch write limit is 500)
  const BATCH_SIZE = 500;
  
  for (let i = 0; i < subscribers.length; i += BATCH_SIZE) {
    const batch = db.batch();
    const subscriberBatch = subscribers.slice(i, i + BATCH_SIZE);
    
    subscriberBatch.forEach((subscriber) => {
      const queueRef = db.collection('email_queue').doc();
      batch.set(queueRef, {
        batch_id: batchId,
        subscriber_email: subscriber.email,
        subscriber_name: subscriber.name || '',
        content_type: content.type,
        content_title: content.title,
        content_slug: content.slug,
        content_data: content, // Store full content for email generation
        status: 'pending', // pending, sent, failed
        attempts: 0,
        max_attempts: 3,
        created_at: admin.firestore.FieldValue.serverTimestamp(),
        updated_at: admin.firestore.FieldValue.serverTimestamp(),
      });
    });
    
    await batch.commit();
  }
  
  console.log(`Successfully queued ${subscribers.length} emails`);
  return batchId;
};

/**
 * Process email queue
 * Sends emails up to daily limit, then stops
 * @returns {Promise<Object>} Processing results
 */
const processQueue = async () => {
  const db = admin.firestore();
  
  // Check daily limit
  const limitCheck = await checkDailyLimit();
  
  if (!limitCheck.canSend) {
    console.log('Daily email limit reached. Will resume tomorrow.');
    return {
      success: false,
      reason: 'daily_limit_reached',
      sent: limitCheck.sent,
      limit: limitCheck.limit,
    };
  }
  
  console.log(`Can send ${limitCheck.remaining} more emails today`);
  
  // Get email settings
  const emailSettings = await getEmailSettings();
  const transporter = createTransporter(emailSettings);
  const senderName = emailSettings.email_sender_name || 'Your Blog';
  const siteUrl = emailSettings.site_url || 'http://bisiolaleye.com';
  
  // Get pending emails (up to remaining limit)
  const pendingSnapshot = await db
    .collection('email_queue')
    .where('status', '==', 'pending')
    .orderBy('created_at', 'asc')
    .limit(limitCheck.remaining)
    .get();
  
  if (pendingSnapshot.empty) {
    console.log('No pending emails in queue');
    return {
      success: true,
      sent: 0,
      message: 'Queue is empty',
    };
  }
  
  console.log(`Processing ${pendingSnapshot.size} emails from queue`);
  
  let sentCount = 0;
  let failedCount = 0;
  
  // Process emails one by one (to respect rate limits)
  for (const doc of pendingSnapshot.docs) {
    const queueItem = doc.data();
    
    try {
      // Generate email template
      const { getEmailTemplate } = require('./emailTemplates');
      const { subject, html, text } = getEmailTemplate(queueItem.content_data, siteUrl);
      
      // Personalize email
      const personalizedHtml = html.replace(/\{name\}/g, queueItem.subscriber_name || 'Reader');
      const personalizedText = text.replace(/\{name\}/g, queueItem.subscriber_name || 'Reader');
      
      // Send email
      await transporter.sendMail({
        from: `"${senderName}" <${emailSettings.email_user}>`,
        to: queueItem.subscriber_email,
        subject: subject,
        text: personalizedText,
        html: personalizedHtml,
      });
      
      // Mark as sent
      await doc.ref.update({
        status: 'sent',
        sent_at: admin.firestore.FieldValue.serverTimestamp(),
        updated_at: admin.firestore.FieldValue.serverTimestamp(),
      });
      
      await incrementSentCount();
      sentCount++;
      
      console.log(`✅ Email sent to: ${queueItem.subscriber_email}`);
      
      // Wait 1 second between emails to avoid rate limits
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
    } catch (error) {
      console.error(`❌ Failed to send email to ${queueItem.subscriber_email}:`, error);
      
      // Update attempts
      const newAttempts = queueItem.attempts + 1;
      const updateData = {
        attempts: newAttempts,
        last_error: error.message,
        updated_at: admin.firestore.FieldValue.serverTimestamp(),
      };
      
      // Mark as failed if max attempts reached
      if (newAttempts >= queueItem.max_attempts) {
        updateData.status = 'failed';
        updateData.failed_at = admin.firestore.FieldValue.serverTimestamp();
        await incrementFailedCount();
      }
      
      await doc.ref.update(updateData);
      failedCount++;
    }
  }
  
  console.log(`Queue processing complete. Sent: ${sentCount}, Failed: ${failedCount}`);
  
  return {
    success: true,
    sent: sentCount,
    failed: failedCount,
    remaining: limitCheck.remaining - sentCount,
  };
};

/**
 * Get queue statistics
 * @returns {Promise<Object>} Queue stats
 */
const getQueueStats = async () => {
  const db = admin.firestore();

  try {
    // Use count aggregation queries
    const [pendingSnapshot, sentSnapshot, failedSnapshot] = await Promise.all([
      db.collection('email_queue').where('status', '==', 'pending').count().get(),
      db.collection('email_queue').where('status', '==', 'sent').count().get(),
      db.collection('email_queue').where('status', '==', 'failed').count().get(),
    ]);

    const dailyStats = await getDailyStats();

    return {
      queue: {
        pending: pendingSnapshot.data().count,
        sent: sentSnapshot.data().count,
        failed: failedSnapshot.data().count,
      },
      today: {
        sent: dailyStats.sent_count || 0,
        failed: dailyStats.failed_count || 0,
        limit: dailyStats.daily_limit || 500,
        remaining: (dailyStats.daily_limit || 500) - (dailyStats.sent_count || 0),
      },
    };
  } catch (error) {
    console.error('Error getting queue stats:', error);
    // Return default stats if there's an error
    return {
      queue: {
        pending: 0,
        sent: 0,
        failed: 0,
      },
      today: {
        sent: 0,
        failed: 0,
        limit: 500,
        remaining: 500,
      },
    };
  }
};

module.exports = {
  addToQueue,
  processQueue,
  checkDailyLimit,
  getQueueStats,
  getDailyStats,
};

