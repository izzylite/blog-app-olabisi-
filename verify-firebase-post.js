// Verify Firebase post was created
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyAemP36Xv5E_z7Nemu_hG8ZBTJOIGqonxs',
  authDomain: 'olabisi-blog-app.firebaseapp.com',
  projectId: 'olabisi-blog-app',
  storageBucket: 'olabisi-blog-app.firebasestorage.app',
  messagingSenderId: '460142062889',
  appId: '1:460142062889:web:5d01f638e7e6762c255b38',
  measurementId: 'G-KV6QB2CLW4'
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function verifyPost() {
  try {
    const postsRef = collection(db, 'blog_posts');
    const snapshot = await getDocs(postsRef);
    
    console.log('\n✅ Firebase Connection Successful!\n');
    console.log(`📊 Total Posts in Firebase: ${snapshot.size}\n`);
    
    snapshot.forEach((doc) => {
      const data = doc.data();
      console.log(`📝 Post ID: ${doc.id}`);
      console.log(`   Title: ${data.title}`);
      console.log(`   Status: ${data.status}`);
      console.log(`   Excerpt: ${data.excerpt}`);
      console.log(`   Created: ${data.createdAt}`);
      console.log('');
    });
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

verifyPost();

