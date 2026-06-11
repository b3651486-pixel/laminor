import { Routes, Route, Navigate } from 'react-router-dom'

import MainLayout from './layouts/MainLayout'

import HomeRoute from './pages/HomeRoute'
import CatalogRoute from './pages/CatalogRoute'
import FavoritesRoute from './pages/FavoritesRoute'
import AboutPage from './pages/AboutPage'
import ContactRoute from './pages/ContactRoute'
import DashboardRoute from './pages/DashboardRoute'
import LaminateTechnologiesRoute from './pages/LaminateTechnologiesRoute'
import AboutLaminatePage from './pages/AboutLaminatePage'

import ProfilePage from './pages/ProfilePage'
import AdminPage from './pages/AdminPage'

import { AuthProvider } from './context/AuthContext'
import { LanguageProvider } from './context/LanguageContext'
import { ThemeProvider } from './context/ThemeContext'

import ProtectedRoute from './routes/ProtectedRoute'
import AdminRoute from './routes/AdminRoute'

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <Routes>

            {/* PUBLIC ROUTES */}
            <Route element={<MainLayout />}>
              <Route path="/" element={<HomeRoute />} />
              <Route path="/catalog" element={<CatalogRoute />} />
              <Route path="/favorites" element={<FavoritesRoute />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/laminat-haqida" element={<AboutLaminatePage />} />
              <Route path="/laminat-texnologiyalari" element={<LaminateTechnologiesRoute />} />
              <Route path="/contact" element={<ContactRoute />} />
              <Route path="/dashboard" element={<DashboardRoute />} />
            </Route>

            {/* PROTECTED */}
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />

            {/* ADMIN ONLY */}
            <Route
              path="/admin"
              element={
                <AdminRoute>
                  <AdminPage />
                </AdminRoute>
              }
            />

            {/* fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />

          </Routes>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  )
}

export default App