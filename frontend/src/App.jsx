import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useEffect } from 'react';
import useAuthStore from './stores/authStore';
import usePlaylistStore from './stores/playlistStore';

import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import HomePage from './pages/HomePage';
import BrowsePage from './pages/BrowsePage';
import PlaylistsPage from './pages/PlaylistsPage';
import PlaylistDetailPage from './pages/PlaylistDetailPage';
import LikedSongsPage from './pages/LikedSongsPage';
import SearchPage from './pages/SearchPage';

function PrivateRoute({ children }) {
  const token = useAuthStore(s => s.token);
  return token ? children : <Navigate to="/login" replace />;
}

function PublicRoute({ children }) {
  const token = useAuthStore(s => s.token);
  return !token ? children : <Navigate to="/" replace />;
}

export default function App() {
  const init = useAuthStore(s => s.init);
  const token = useAuthStore(s => s.token);
  const fetchMyPlaylists = usePlaylistStore(s => s.fetchMyPlaylists);

  useEffect(() => { init(); }, []);
  useEffect(() => { if (token) fetchMyPlaylists(); }, [token]);

  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#111118',
            color: '#fff',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '12px',
            fontSize: '14px',
          },
          success: { iconTheme: { primary: '#8b5cf6', secondary: '#fff' } },
          error: { iconTheme: { primary: '#f43f5e', secondary: '#fff' } },
        }}
      />
      <Routes>
        <Route path="/login"    element={<PublicRoute><LoginPage /></PublicRoute>} />
        <Route path="/register" element={<PublicRoute><RegisterPage /></PublicRoute>} />
        <Route path="/" element={<PrivateRoute><Layout /></PrivateRoute>}>
          <Route index        element={<HomePage />} />
          <Route path="browse"   element={<BrowsePage />} />
          <Route path="search"   element={<SearchPage />} />
          <Route path="playlists"      element={<PlaylistsPage />} />
          <Route path="playlists/:id"  element={<PlaylistDetailPage />} />
          <Route path="liked"          element={<LikedSongsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
