/**
 * AdminApp.jsx - Complete Admin Panel Integration Example
 *
 * This file demonstrates how to set up the admin panel with routing.
 * Copy this code to your main App.jsx or integrate it with your existing routing.
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthProvider } from './context/AuthContext';
import AdminRoutes from './routes/adminRoutes';

// Placeholder for your public site routes
function PublicSite() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Public Website</h1>
        <p className="text-gray-600 mb-6">Your public blog pages go here</p>
        <a
          href="/admin"
          className="inline-block px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
        >
          Go to Admin Panel
        </a>
      </div>
    </div>
  );
}

function AdminApp() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public Site Routes */}
          <Route path="/" element={<PublicSite />} />
          {/* Add your public routes here: /blog, /about, etc. */}

          {/* Admin Routes */}
          <Route path="/admin/*" element={<AdminRoutes />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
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
      </AuthProvider>
    </BrowserRouter>
  );
}

export default AdminApp;
