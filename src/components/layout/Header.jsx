import { NavLink, Link } from 'react-router-dom'
import { brandAssets, primaryNavItems } from '../../data/siteData'
import { useAuth } from '../../context/AuthContext'
import { useLanguage } from '../../context/LanguageContext'
import { useTheme } from '../../context/ThemeContext'
import { t } from '../../data/translations'
import { Globe, Sun, Moon } from 'lucide-react'

function Header({ cartCount, favoritesCount, onOpenCart, onToggleMobileMenu }) {
  const { user, isAuthenticated } = useAuth()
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
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-16 border-b border-white/8 bg-[var(--color-black)]">
      <div className="mx-auto flex h-full max-w-[1600px] items-center px-4 md:px-10">
        <Link to="/" className="mr-auto flex items-center gap-3">
          <img src={brandAssets.logo} alt="Laminor" className="h-10 w-10 rounded-lg object-cover" />
          <span className="hidden text-sm font-extrabold uppercase tracking-[0.22em] text-white sm:inline">LAMINOR</span>
        </Link>

        <nav className="hidden h-full md:flex">
          {primaryNavItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              {navTranslationKeys[item.to] ? t(navTranslationKeys[item.to], language) : item.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-3 flex items-center gap-2">
          <NavLink to="/favorites" className={({ isActive }) => `favorites-link hidden lg:inline-flex ${isActive ? 'active' : ''}`}>
            {language === 'uz' ? 'Saqlanganlar' : 'Избранное'}
            <span>{favoritesCount}</span>
          </NavLink>

          <NavLink to={user?.role === 'admin' ? '/admin' : '/dashboard'} className={({ isActive }) => `dashboard-link hidden lg:inline-flex ${isActive ? 'active' : ''}`}>
            {language === 'uz' ? 'Dashboard' : 'Панель'}
          </NavLink>

          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={toggleTheme}
            className="flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs font-bold text-white/65 transition hover:border-white/20 hover:text-white"
            aria-label="Toggle theme"
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* Language Toggle Button */}
          <button
            type="button"
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs font-bold text-white/65 transition hover:border-white/20 hover:text-white"
            aria-label="Toggle language"
            title={`Current: ${language.toUpperCase()}`}
          >
            <Globe size={16} />
            <span>{language.toUpperCase()}</span>
          </button>

          {/* Profile Button */}
          <NavLink
            to="/profile"
            className={({ isActive }) => `profile-link hidden lg:inline-flex ${isActive ? 'active' : ''}`}
          >
            {isAuthenticated ? (
              <>
                <span className="profile-avatar-small">
                  {user?.name?.charAt(0).toUpperCase() || 'U'}
                </span>
                <span className="profile-name">{user?.name || (language === 'uz' ? 'Profil' : 'Профиль')}</span>
              </>
            ) : (
              language === 'uz' ? 'Kirish' : 'Вход'
            )}
          </NavLink>

          <button type="button" onClick={onOpenCart} className="nav-cart-btn">
            {language === 'uz' ? 'Savat' : 'Корзина'}
            <span className={`cart-badge ${cartCount ? 'pop' : ''}`}>{cartCount}</span>
          </button>

          <button type="button" className="mobile-menu-btn md:hidden" onClick={onToggleMobileMenu} aria-label="Menu">
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header