import { NavLink, Link } from 'react-router-dom'
import { brandAssets, primaryNavItems } from '../../data/siteData'
import { useAuth } from '../../context/AuthContext'
import { useLanguage } from '../../context/LanguageContext'
import { t } from '../../data/translations'
import { Globe } from 'lucide-react'

function Header({ cartCount, favoritesCount, onOpenCart, onToggleMobileMenu }) {
  const { user, isAuthenticated } = useAuth()
  const { language, toggleLanguage } = useLanguage()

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
          {primaryNavItems.filter((item) => !['/','/favorites'].includes(item.to)).map((item) => {
            // Show all items on lg+, but only critical items on md
            const hideOnMd = ['/laminat-haqida', '/laminat-texnologiyalari'].includes(item.to);
            const className = hideOnMd ? 'hidden lg:inline-flex' : '';
            return (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => `nav-link ${className} ${isActive ? 'active' : ''}`}>
                {navTranslationKeys[item.to] ? t(navTranslationKeys[item.to], language) : item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="ml-2 sm:ml-3 flex items-center gap-1 sm:gap-1.5 md:gap-2 lg:gap-3">
          <NavLink to="/favorites" className={({ isActive }) => `favorites-link hidden lg:inline-flex ${isActive ? 'active' : ''}`}>
            {language === 'uz' ? 'Saqlanganlar' : 'Избранное'}
            <span>{favoritesCount}</span>
          </NavLink>

          {user?.role === 'admin' && (
            <NavLink to="/admin" className={({ isActive }) => `dashboard-link hidden lg:inline-flex ${isActive ? 'active' : ''}`}>
              {language === 'uz' ? 'Dashboard' : 'Панель'}
            </NavLink>
          )}

          {/* Language Toggle Button */}
          <button
            type="button"
            onClick={toggleLanguage}
            className="flex items-center justify-center gap-1 sm:gap-1.5 h-10 rounded-lg border border-white/10 px-2 sm:px-3 md:px-4 text-[8px] sm:text-[9px] md:text-xs font-bold text-white/65 transition hover:border-white/20 hover:text-white whitespace-nowrap"
            aria-label="Toggle language"
            title={`Current: ${language.toUpperCase()}`}
          >
            <Globe size={14} className="sm:w-4 sm:h-4" />
            <span className="text-[8px] sm:text-[9px] md:text-xs font-bold">{language.toUpperCase()}</span>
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
            {t('nav_cart', language)}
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