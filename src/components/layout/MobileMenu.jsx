import { NavLink } from 'react-router-dom'
import { mobileNavItems } from '../../data/siteData'
import { useAuth } from '../../context/AuthContext'

function MobileMenu({ open, onClose }) {
  const { user, isAuthenticated, logout } = useAuth()
  return (
    <div className={`mobile-sheet ${open ? 'open' : ''}`}>
      <div className="mobile-sheet-card">
        <div className="mobile-sheet-head">
          <span>Bo'limlar</span>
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
                {user?.name || 'Profil'}
              </span>
            ) : (
              'Kirish'
            )}
          </NavLink>

          {mobileNavItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => (isActive ? 'active' : '')} onClick={onClose}>
              {item.label}
            </NavLink>
          ))}

          {/* Admin Link - Only show for admin */}
          {isAuthenticated && user?.role === 'admin' && (
            <NavLink to="/admin" className={({ isActive }) => (isActive ? 'active' : '')} onClick={onClose}>
              Mahsulotlarni boshqarish
            </NavLink>
          )}

          {/* Logout Button */}
          {isAuthenticated && (
            <button
              onClick={() => {
                logout()
                onClose()
              }}
              className="text-left text-red-500"
            >
              Chiqish
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default MobileMenu
