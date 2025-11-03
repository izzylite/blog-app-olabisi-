import { Route, Routes, Navigate } from 'react-router-dom';
import {
  AdminLayout,
  ProtectedRoute,
} from '../components/admin';
import {
  Login,
  Dashboard,
  ManagePosts,
  CreatePost,
  EditPost,
  ManagePodcasts,
  CreatePodcast,
  EditPodcast,
  ManageBooks,
  CreateBook,
  EditBook,
  ManageProducts,
  CreateProduct,
  EditProduct,
  ManageComments,
  ManageSubscribers,
  Settings,
  MediaLibraryPage,
} from '../pages/admin';
import ManageMessages from '../pages/admin/ManageMessages';

export default function AdminRoutes() {
  return (
    <Routes>
      {/* Public Admin Routes */}
      <Route path="login" element={<Login />} />

      {/* Protected Admin Routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />

          {/* Posts Management */}
          <Route path="posts" element={<ManagePosts />} />
          <Route path="posts/create" element={<CreatePost />} />
          <Route path="posts/edit/:id" element={<EditPost />} />

          {/* Podcasts Management */}
          <Route path="podcasts" element={<ManagePodcasts />} />
          <Route path="podcasts/create" element={<CreatePodcast />} />
          <Route path="podcasts/edit/:id" element={<EditPodcast />} />

          {/* Books Management */}
          <Route path="books" element={<ManageBooks />} />
          <Route path="books/create" element={<CreateBook />} />
          <Route path="books/edit/:id" element={<EditBook />} />

          {/* Products Management */}
          <Route path="products" element={<ManageProducts />} />
          <Route path="products/create" element={<CreateProduct />} />
          <Route path="products/edit/:id" element={<EditProduct />} />

          {/* Engagement */}
          <Route path="comments" element={<ManageComments />} />
          <Route path="messages" element={<ManageMessages />} />
          <Route path="subscribers" element={<ManageSubscribers />} />

          {/* Media & Settings */}
          <Route path="media" element={<MediaLibraryPage />} />
          <Route path="settings" element={<Settings />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="dashboard" replace />} />
        </Route>
      </Route>
    </Routes>
  );
}
