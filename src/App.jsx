import { Navigate, Route, Routes } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import HomeRoute from './pages/HomeRoute'
import CatalogRoute from './pages/CatalogRoute'
import FavoritesRoute from './pages/FavoritesRoute'
import AboutPage from './pages/AboutPage'
import ContactRoute from './pages/ContactRoute'
import DashboardRoute from './pages/DashboardRoute'
import ProfilePage from './pages/ProfilePage'
import AdminPage from './pages/AdminPage'
import { AuthProvider } from './context/AuthContext'

function App() {
  return (
    <AuthProvider>
      <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomeRoute />} />
        <Route path="/catalog" element={<CatalogRoute />} />
        <Route path="/favorites" element={<FavoritesRoute />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactRoute />} />
        <Route path="/dashboard" element={<DashboardRoute />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/admin" element={<AdminPage />} />
    </Routes>
    </AuthProvider>
  )
}

export default App
