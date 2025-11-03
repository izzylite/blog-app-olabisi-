import { Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import { Header, Footer } from '@/components/layout';
import { ToastContainer } from 'react-toastify';
import GoogleAnalytics from '@/components/common/GoogleAnalytics';
import useSEO from '@/hooks/useSEO';
import 'react-toastify/dist/ReactToastify.css';

// Public Pages
import Home from '@/pages/public/Home';
import Blog from '@/pages/public/Blog';
import BlogPost from '@/pages/public/BlogPost';
import Podcast from '@/pages/public/Podcast';
import Books from '@/pages/public/Books';
import Shop from '@/pages/public/Shop';
import Connect from '@/pages/public/Connect';
import PrivacyPolicy from '@/pages/public/PrivacyPolicy';
import TermsOfService from '@/pages/public/TermsOfService';
import Unsubscribe from '@/pages/public/Unsubscribe';
import NotFound from '@/pages/public/NotFound';

// Admin Routes
import AdminRoutes from '@/routes/adminRoutes';

function App() {
  const { seoSettings } = useSEO();

  // Update favicon dynamically
  useEffect(() => {
    if (seoSettings.favicon_url) {
      let favicon = document.querySelector('link[rel="icon"]');
      if (favicon) {
        favicon.setAttribute('href', seoSettings.favicon_url);
      } else {
        favicon = document.createElement('link');
        favicon.setAttribute('rel', 'icon');
        favicon.setAttribute('href', seoSettings.favicon_url);
        document.head.appendChild(favicon);
      }
    }
  }, [seoSettings.favicon_url]);

  return (
    <>
      {/* Google Analytics */}
      <GoogleAnalytics measurementId={seoSettings.google_analytics_id} />

      <Routes>
        {/* Admin Routes - No Header/Footer */}
        <Route path="/admin/*" element={<AdminRoutes />} />

        {/* Public Routes - With Header/Footer */}
        <Route
          path="/*"
          element={
            <div className="min-h-screen flex flex-col bg-background">
              <Header />
              <main className="flex-grow">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/blog" element={<Blog />} />
                  <Route path="/blog/:slug" element={<BlogPost />} />
                  <Route path="/podcast" element={<Podcast />} />
                  <Route path="/books" element={<Books />} />
                  <Route path="/shop" element={<Shop />} />
                  <Route path="/connect" element={<Connect />} />
                  <Route path="/privacy" element={<PrivacyPolicy />} />
                  <Route path="/terms" element={<TermsOfService />} />
                  <Route path="/unsubscribe" element={<Unsubscribe />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
              <Footer />
            </div>
          }
        />
      </Routes>

      {/* Toast Notifications */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </>
  );
}

export default App;
