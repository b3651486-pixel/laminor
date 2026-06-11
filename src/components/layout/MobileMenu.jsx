





import { NavLink } from 'react-router-dom'
import { mobileNavItems } from '../../data/siteData'
import { useAuth } from '../../context/AuthContext'
import { useLanguage } from '../../context/LanguageContext'
import { useTheme } from '../../context/ThemeContext'
import { t } from '../../data/translations'
import { Sun, Moon, Globe } from 'lucide-react'

function MobileMenu({ open, onClose }) {
  const { user, isAuthenticated, logout } = useAuth()
  const { language, toggleLanguage } = useLanguage()
  const { theme, toggleTheme } = useTheme()

  const navTranslationKeys = {
    '/': 'nav_home',
    '/catalog': 'nav_catalog',
    '/favorites': 'nav_favorites',
    '/about': 'nav_about',
    '/laminat-haqida': 'nav_laminat_about',
    '/laminat-texnologiyalari': 'nav_laminat_tech',
    '/contact': 'nav_contact',
    '/dashboard': 'nav_dashboard',
  }
  return (
    <div className={`mobile-sheet ${open ? 'open' : ''}`}>
      <div className="mobile-sheet-card">
        <div className="mobile-sheet-head">
          <span>{language === 'uz' ? 'Bo\'limlar' : 'Разделы'}</span>
          <button type="button" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="mobile-sheet-links">
          {/* Profile Link */}
          <NavLink to="/profile" className={({ isActive }) => (isActive ? 'active' : '')} onClick={onClose}>
            {isAuthenticated ? (
              <span className="flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-blue)] text-[10px] font-bold text-white">
                  {user?.name?.charAt(0).toUpperCase() || 'U'}
                </span>
                {user?.name || t('nav_profile', language)}
              </span>
            ) : (
              t('nav_login', language)
            )}
          </NavLink>

          {mobileNavItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => (isActive ? 'active' : '')} onClick={onClose}>
              {navTranslationKeys[item.to] ? t(navTranslationKeys[item.to], language) : item.label}
            </NavLink>
          ))}

          {/* Admin Link - Only show for admin */}
          {isAuthenticated && user?.role === 'admin' && (
            <NavLink to="/admin" className={({ isActive }) => (isActive ? 'active' : '')} onClick={onClose}>
              {t('menu_admin_manage', language)}
            </NavLink>
          )}

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="flex items-center gap-2 text-left"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            <span>{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
          </button>

          {/* Language Toggle Button */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-2 text-left"
          >
            <Globe size={16} />
            <span>{language === 'uz' ? 'Язык' : language === 'ru' ? 'Язык' : 'Language'}: {language.toUpperCase()}</span>
          </button>

          {/* Logout Button */}
          {isAuthenticated && (
            <button
              onClick={() => {
                logout()
                onClose()
              }}
              className="text-left text-red-500"
            >
              {t('menu_logout', language)}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default MobileMenu
