import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { AdminAuthProvider } from './context/AdminAuthContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { MobileNav } from './components/layout/MobileNav';
import { ModalTrailer } from './components/common/ModalTrailer';

// Public Pages
import { HomePage } from './pages/HomePage';
import { WatchPage } from './pages/WatchPage';
import { AnimeDetailPage } from './pages/AnimeDetailPage';
import { SchedulePage } from './pages/SchedulePage';
import { AnimeListPage } from './pages/AnimeListPage';
import { BrowsePage } from './pages/BrowsePage';
import { HistoryPage } from './pages/HistoryPage';
import { BookmarkPage } from './pages/BookmarkPage';

// Admin CMS Pages
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminAnimeListPage } from './pages/admin/AdminAnimeListPage';
import { AdminEpisodeListPage } from './pages/admin/AdminEpisodeListPage';
import { AdminScheduledQueuePage } from './pages/admin/AdminScheduledQueuePage';
import { AdminReuploaderHubPage } from './pages/admin/AdminReuploaderHubPage';
import { AdminSchedulePage } from './pages/admin/AdminSchedulePage';
import { AdminCommentsPage } from './pages/admin/AdminCommentsPage';
import { AdminBackupPage } from './pages/admin/AdminBackupPage';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';

function AppContent() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen bg-dark-bg text-dark-text flex flex-col selection:bg-brand-600 selection:text-white">
      {!isAdminRoute && <Navbar />}

      <main className="flex-1">
        <Routes>
          {/* Public Streaming Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/anime/:slug" element={<AnimeDetailPage />} />
          <Route path="/watch/:animeSlug/:episodeSlug" element={<WatchPage />} />
          <Route path="/watch/:animeSlug" element={<WatchPage />} />
          <Route path="/jadwal" element={<SchedulePage />} />
          <Route path="/anime-list" element={<AnimeListPage />} />
          <Route path="/browse" element={<BrowsePage />} />
          <Route path="/riwayat" element={<HistoryPage />} />
          <Route path="/bookmark" element={<BookmarkPage />} />

          {/* Admin CMS Routes */}
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/admin/anime" element={<AdminAnimeListPage />} />
          <Route path="/admin/anime/:animeId/episodes" element={<AdminEpisodeListPage />} />
          <Route path="/admin/scheduled" element={<AdminScheduledQueuePage />} />
          <Route path="/admin/reuploader" element={<AdminReuploaderHubPage />} />
          <Route path="/admin/jadwal" element={<AdminSchedulePage />} />
          <Route path="/admin/comments" element={<AdminCommentsPage />} />
          <Route path="/admin/backup" element={<AdminBackupPage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {!isAdminRoute && (
        <>
          <Footer />
          <MobileNav />
          <ModalTrailer />
        </>
      )}
    </div>
  );
}

export function App() {
  return (
    <AdminAuthProvider>
      <AppProvider>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </AppProvider>
    </AdminAuthProvider>
  );
}

export default App;
