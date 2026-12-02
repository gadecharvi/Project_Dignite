import React, { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { AuthProvider } from './context/AuthContext';
import { Layout } from './components/Layout';
import { LoadingScreen } from './components/DigniteMark';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { AgendaPage } from './pages/AgendaPage';
import { TeamPage } from './pages/TeamPage';
import { InitiativesPage } from './pages/InitiativesPage';
import { InitiativeDetailPage } from './pages/InitiativeDetailPage';
import { GlobalMessagesPage } from './pages/GlobalMessagesPage';
import { GalleryPage } from './pages/GalleryPage';
import { BlogPage } from './pages/BlogPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { JoinPage } from './pages/JoinPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 650);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AuthProvider>
      <BrowserRouter>
        <AnimatePresence>{showSplash && <LoadingScreen visible={showSplash} />}</AnimatePresence>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/agenda" element={<AgendaPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/initiatives" element={<InitiativesPage />} />
            <Route path="/initiatives/:slug" element={<InitiativeDetailPage />} />
            <Route path="/global-messages" element={<GlobalMessagesPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/stories" element={<BlogPage />} />
            <Route path="/stories/:slug" element={<BlogDetailPage />} />
            <Route path="/join" element={<JoinPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AuthProvider>
  );
}
