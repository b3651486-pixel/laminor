import { NavLink, Link } from 'react-router-dom'
import { brandAssets, primaryNavItems } from '../../data/siteData'
import { useAuth } from '../../context/AuthContext'

function Header({ cartCount, favoritesCount, onOpenCart, onToggleMobileMenu }) {
  const { user, isAuthenticated } = useAuth()
  return (
    <header className="fixed inset-x-0 top-0 z-50 h-16 border-b border-white/8 bg-[var(--color-black)]">
      <div className="mx-auto flex h-full max-w-[1600px] items-center px-4 md:px-10">
        <Link to="/" className="mr-auto flex items-center gap-3">
          <img src={brandAssets.logo} alt="Laminor" className="h-8 w-8 rounded-lg object-cover" />
          <span className="text-sm font-extrabold uppercase tracking-[0.22em] text-white">LAMINOR</span>
        </Link>

        <nav className="hidden h-full md:flex">
          {primaryNavItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-3 flex items-center gap-2">
          <NavLink to="/favorites" className={({ isActive }) => `favorites-link hidden lg:inline-flex ${isActive ? 'active' : ''}`}>
            Saqlanganlar
            <span>{favoritesCount}</span>
          </NavLink>

          <NavLink to="/dashboard" className={({ isActive }) => `dashboard-link hidden lg:inline-flex ${isActive ? 'active' : ''}`}>
            Dashboard
          </NavLink>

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
                <span className="profile-name">{user?.name || 'Profil'}</span>
              </>
            ) : (
              'Kirish'
            )}
          </NavLink>

          <button type="button" onClick={onOpenCart} className="nav-cart-btn">
            Savat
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
