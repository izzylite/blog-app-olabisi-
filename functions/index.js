/**
 * Firebase Cloud Functions for Blog Newsletter Notifications
 *
 * Sends email notifications to newsletter subscribers when:
 * - New blog post is published
 * - New podcast episode is published
 * - New book is published
 * - New product is added to shop
 */

const { onDocumentCreated, onDocumentUpdated, onDocumentDeleted } = require('firebase-functions/v2/firestore');
const { onCall, HttpsError } = require('firebase-functions/v2/https');
const { onSchedule } = require('firebase-functions/v2/scheduler');
const admin = require('firebase-admin');
const { sendNewContentEmail } = require('./emailService');
const { processQueue, getQueueStats } = require('./emailQueue');

// Initialize Firebase Admin
admin.initializeApp();

/**
 * Trigger when a blog post is published
 * Sends email to all active subscribers
 */
exports.onBlogPostPublished = onDocumentUpdated('blog_posts/{postId}', async (event) => {
  const before = event.data.before.data();
  const after = event.data.after.data();

  // Only send email if status changed from draft to published
  if (before.status !== 'published' && after.status === 'published') {
    console.log(`Blog post published: ${after.title}`);

    try {
      await sendNewContentEmail({
        type: 'blog',
        title: after.title,
        excerpt: after.excerpt || '',
        slug: after.slug,
        featured_image: after.featured_image || '',
        author: after.author || 'Admin',
        published_at: after.published_at,
      });

      console.log(`Email sent for blog post: ${after.title}`);
    } catch (error) {
      console.error('Error sending blog post email:', error);
    }
  }
});

/**
 * Trigger when a podcast episode is published
 * Sends email to all active subscribers
 */
exports.onPodcastPublished = onDocumentUpdated('podcasts/{podcastId}', async (event) => {
  const before = event.data.before.data();
  const after = event.data.after.data();

  // Only send email if status changed to published
  if (before.status !== 'published' && after.status === 'published') {
    console.log(`Podcast published: ${after.title}`);

    try {
      await sendNewContentEmail({
        type: 'podcast',
        title: after.title,
        excerpt: after.description || '',
        slug: after.slug,
        featured_image: after.cover_image || '',
        author: after.host || 'Admin',
        published_at: after.published_at,
        duration: after.duration,
      });

      console.log(`Email sent for podcast: ${after.title}`);
    } catch (error) {
      console.error('Error sending podcast email:', error);
    }
  }
});

/**
 * Trigger when a new book is published
 * Sends email to all active subscribers
 */
exports.onBookPublished = onDocumentCreated('books/{bookId}', async (event) => {
  const book = event.data.data();

  console.log(`New book published: ${book.title}`);

  try {
    await sendNewContentEmail({
      type: 'book',
      title: book.title,
      excerpt: book.description || '',
      slug: book.slug,
      featured_image: book.cover_image || '',
      author: book.author || 'Admin',
      published_at: book.published_at || admin.firestore.Timestamp.now(),
      purchase_link: book.purchase_link,
    });

    console.log(`Email sent for book: ${book.title}`);
  } catch (error) {
    console.error('Error sending book email:', error);
  }
});

/**
 * Trigger when a new product is added to shop
 * Sends email to all active subscribers
 */
exports.onProductPublished = onDocumentCreated('products/{productId}', async (event) => {
  const product = event.data.data();

  console.log(`New product published: ${product.name}`);

  try {
    await sendNewContentEmail({
      type: 'product',
      title: product.name,
      excerpt: product.description || '',
      slug: product.slug,
      featured_image: product.image || '',
      author: 'Admin',
      published_at: product.created_at || admin.firestore.Timestamp.now(),
      price: product.price,
    });

    console.log(`Email sent for product: ${product.name}`);
  } catch (error) {
    console.error('Error sending product email:', error);
  }
});

/**
 * Manual trigger to send test email
 * Call this function to test email sending
 */
exports.sendTestEmail = onCall(async (request) => {
  // Verify admin authentication
  if (!request.auth) {
    throw new HttpsError(
      'unauthenticated',
      'User must be authenticated to send test emails'
    );
  }

  try {
    await sendNewContentEmail({
      type: 'blog',
      title: 'Test Blog Post',
      excerpt: 'This is a test email to verify the newsletter system is working correctly.',
      slug: 'test-blog-post',
      featured_image: '',
      author: 'Admin',
      published_at: admin.firestore.Timestamp.now(),
    });

    return { success: true, message: 'Test email sent successfully' };
  } catch (error) {
    console.error('Error sending test email:', error);
    throw new HttpsError('internal', error.message);
  }
});

/**
 * Automatically delete Storage file when media_library document is deleted
 * Prevents orphaned files in Firebase Storage
 */
exports.onMediaDeleted = onDocumentDeleted('media_library/{mediaId}', async (event) => {
  const media = event.data.data();
  const storagePath = media.storage_path;

  if (!storagePath) {
    console.log('No storage path found for media:', event.params.mediaId);
    return null;
  }

  try {
    // Delete file from Firebase Storage
    const bucket = admin.storage().bucket();
    const file = bucket.file(storagePath);

    await file.delete();
    console.log(`Deleted storage file: ${storagePath}`);
  } catch (error) {
    // Log error but don't throw - document is already deleted
    console.error(`Error deleting storage file ${storagePath}:`, error);
  }
});

/**
 * Automatically delete blog post images when blog post is deleted
 * Cleans up featured_image from Storage
 */
exports.onBlogPostDeleted = onDocumentDeleted('blog_posts/{postId}', async (event) => {
  const post = event.data.data();
  const featuredImage = post.featured_image;

  if (!featuredImage) {
    console.log('No featured image for post:', event.params.postId);
    return null;
  }

  try {
    // Extract storage path from URL
    // URL format: https://firebasestorage.googleapis.com/v0/b/{bucket}/o/{path}?alt=media&token={token}
    const url = new URL(featuredImage);
    const pathMatch = url.pathname.match(/\/o\/(.+?)(\?|$)/);

    if (pathMatch && pathMatch[1]) {
      const storagePath = decodeURIComponent(pathMatch[1]);
      const bucket = admin.storage().bucket();
      const file = bucket.file(storagePath);

      await file.delete();
      console.log(`Deleted blog post image: ${storagePath}`);
    }
  } catch (error) {
    console.error(`Error deleting blog post image:`, error);
  }
});

/**
 * Automatically delete podcast files when podcast is deleted
 * Cleans up cover_image and audio_file from Storage
 */
exports.onPodcastDeleted = onDocumentDeleted('podcasts/{podcastId}', async (event) => {
  const podcast = event.data.data();
  const filesToDelete = [];

  // Add cover image if exists
  if (podcast.cover_image) {
    filesToDelete.push(podcast.cover_image);
  }

  // Add audio file if exists
  if (podcast.audio_file) {
    filesToDelete.push(podcast.audio_file);
  }

  if (filesToDelete.length === 0) {
    console.log('No files to delete for podcast:', event.params.podcastId);
    return null;
  }

  const bucket = admin.storage().bucket();

  for (const fileUrl of filesToDelete) {
    try {
      const url = new URL(fileUrl);
      const pathMatch = url.pathname.match(/\/o\/(.+?)(\?|$)/);

      if (pathMatch && pathMatch[1]) {
        const storagePath = decodeURIComponent(pathMatch[1]);
        const file = bucket.file(storagePath);

        await file.delete();
        console.log(`Deleted podcast file: ${storagePath}`);
      }
    } catch (error) {
      console.error(`Error deleting podcast file ${fileUrl}:`, error);
    }
  }
});

/**
 * Automatically delete book cover when book is deleted
 * Cleans up cover_image from Storage
 */
exports.onBookDeleted = onDocumentDeleted('books/{bookId}', async (event) => {
  const book = event.data.data();
  const coverImage = book.cover_image;

  if (!coverImage) {
    console.log('No cover image for book:', event.params.bookId);
    return null;
  }

  try {
    const url = new URL(coverImage);
    const pathMatch = url.pathname.match(/\/o\/(.+?)(\?|$)/);

    if (pathMatch && pathMatch[1]) {
      const storagePath = decodeURIComponent(pathMatch[1]);
      const bucket = admin.storage().bucket();
      const file = bucket.file(storagePath);

      await file.delete();
      console.log(`Deleted book cover: ${storagePath}`);
    }
  } catch (error) {
    console.error(`Error deleting book cover:`, error);
  }
});

/**
 * Automatically delete product images when product is deleted
 * Cleans up image and images array from Storage
 */
exports.onProductDeleted = onDocumentDeleted('products/{productId}', async (event) => {
  const product = event.data.data();
  const filesToDelete = [];

  // Add main image if exists
  if (product.image) {
    filesToDelete.push(product.image);
  }

  // Add additional images if exist
  if (product.images && Array.isArray(product.images)) {
    filesToDelete.push(...product.images);
  }

  if (filesToDelete.length === 0) {
    console.log('No images to delete for product:', event.params.productId);
    return null;
  }

  const bucket = admin.storage().bucket();

  for (const fileUrl of filesToDelete) {
    try {
      const url = new URL(fileUrl);
      const pathMatch = url.pathname.match(/\/o\/(.+?)(\?|$)/);

      if (pathMatch && pathMatch[1]) {
        const storagePath = decodeURIComponent(pathMatch[1]);
        const file = bucket.file(storagePath);

        await file.delete();
        console.log(`Deleted product image: ${storagePath}`);
      }
    } catch (error) {
      console.error(`Error deleting product image ${fileUrl}:`, error);
    }
  }
});

/**
 * Create notification when a new comment is posted
 * Notifies admin about new comments for moderation
 */
exports.onCommentCreated = onDocumentCreated('comments/{commentId}', async (event) => {
  const comment = event.data.data();
  const commentId = event.params.commentId;

  console.log(`New comment created: ${commentId}`);

  try {
    // Get the post title
    let postTitle = 'Unknown Post';
    if (comment.post_id) {
      const postDoc = await admin.firestore().collection('blog_posts').doc(comment.post_id).get();
      if (postDoc.exists) {
        postTitle = postDoc.data().title;
      }
    }

    // Create notification
    await admin.firestore().collection('notifications').add({
      type: 'comment',
      title: 'New Comment',
      message: `${comment.author_name} commented on "${postTitle}"`,
      link: `/admin/comments`,
      read: false,
      created_at: admin.firestore.FieldValue.serverTimestamp(),
      metadata: {
        comment_id: commentId,
        post_id: comment.post_id,
        author_name: comment.author_name,
        post_title: postTitle,
      },
    });

    console.log(`Notification created for comment: ${commentId}`);
  } catch (error) {
    console.error('Error creating comment notification:', error);
  }
});

/**
 * Create notification when a new newsletter subscriber joins
 * Notifies admin about new subscribers
 */
exports.onSubscriberCreated = onDocumentCreated('newsletter_subscribers/{subscriberId}', async (event) => {
  const subscriber = event.data.data();
  const subscriberId = event.params.subscriberId;

  console.log(`New subscriber: ${subscriber.email}`);

  try {
    // Create notification
    await admin.firestore().collection('notifications').add({
      type: 'subscriber',
      title: 'New Subscriber',
      message: `${subscriber.email} subscribed to your newsletter`,
      link: `/admin/subscribers`,
      read: false,
      created_at: admin.firestore.FieldValue.serverTimestamp(),
      metadata: {
        subscriber_id: subscriberId,
        email: subscriber.email,
      },
    });

    console.log(`Notification created for subscriber: ${subscriberId}`);
  } catch (error) {
    console.error('Error creating subscriber notification:', error);
  }
});

// ============================================================================
// EMAIL QUEUE FUNCTIONS
// ============================================================================

/**
 * Scheduled function to process email queue daily
 * Runs every day at 9:00 AM UTC
 */
exports.processEmailQueueScheduled = onSchedule({
  schedule: '0 9 * * *',
  timeZone: 'UTC',
}, async (event) => {
  console.log('Running scheduled email queue processing...');

  try {
    const result = await processQueue();
    console.log('Scheduled queue processing result:', result);
    return result;
  } catch (error) {
    console.error('Error in scheduled queue processing:', error);
    throw error;
  }
});

/**
 * Manual trigger to process email queue
 * Can be called from admin dashboard
 */
exports.processEmailQueue = onCall(async (request) => {
  // Check if user is authenticated
  if (!request.auth) {
    throw new HttpsError('unauthenticated', 'User must be authenticated');
  }

  console.log('Manual email queue processing triggered by:', request.auth.uid);

  try {
    const result = await processQueue();
    return {
      success: true,
      data: result,
    };
  } catch (error) {
    console.error('Error processing email queue:', error);
    throw new HttpsError('internal', error.message);
  }
});

/**
 * Get email queue statistics
 * Can be called from admin dashboard
 */
exports.getEmailQueueStats = onCall(async (request) => {
  // Check if user is authenticated
  if (!request.auth) {
    throw new HttpsError('unauthenticated', 'User must be authenticated');
  }

  try {
    console.log('Fetching email queue stats...');
    const stats = await getQueueStats();
    console.log('Queue stats retrieved successfully:', stats);

    return {
      success: true,
      data: stats,
    };
  } catch (error) {
    console.error('Error getting queue stats:', error);
    console.error('Error stack:', error.stack);

    // Return a more user-friendly error with default stats
    return {
      success: false,
      error: error.message,
      data: {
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
      },
    };
  }
});

/**
 * Trigger when a contact message is created
 * Creates admin notification and sends email alert
 */
exports.onContactMessageCreated = onDocumentCreated('contact_messages/{messageId}', async (event) => {
  const messageData = event.data.data();
  const messageId = event.params.messageId;

  console.log(`New contact message from: ${messageData.email}`);

  try {
    // Create admin notification
    await admin.firestore().collection('notifications').add({
      type: 'contact_message',
      title: 'New Contact Message',
      message: `${messageData.name} sent you a message: "${messageData.subject}"`,
      data: {
        messageId: messageId,
        name: messageData.name,
        email: messageData.email,
        subject: messageData.subject,
      },
      read: false,
      created_at: admin.firestore.FieldValue.serverTimestamp(),
      link: `/admin/messages/${messageId}`,
    });

    console.log('Admin notification created for contact message');

    // Add email to queue for admin notification
    await admin.firestore().collection('email_queue').add({
      to: process.env.ADMIN_EMAIL || 'admin@example.com',
      subject: `New Contact Message: ${messageData.subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #570021;">New Contact Message</h2>
          <div style="background: #f5f2f2; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>From:</strong> ${messageData.name}</p>
            <p><strong>Email:</strong> <a href="mailto:${messageData.email}">${messageData.email}</a></p>
            <p><strong>Subject:</strong> ${messageData.subject}</p>
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-wrap;">${messageData.message}</p>
          </div>
          <p style="color: #666; font-size: 14px;">
            View and reply to this message in your
            <a href="${process.env.SITE_URL || 'https://olabisi-blog-app.web.app'}/admin/messages/${messageId}"
               style="color: #570021;">admin dashboard</a>.
          </p>
        </div>
      `,
      status: 'pending',
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      attempts: 0,
    });

    console.log('Email queued for contact message notification');
  } catch (error) {
    console.error('Error processing contact message:', error);
  }
});
