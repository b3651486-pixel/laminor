import { NavLink } from 'react-router-dom'
import { primaryNavItems } from '../../data/siteData'

function BottomNav() {
  return (
    <nav className="bottom-nav md:hidden">
      {primaryNavItems.map((item) => (
        <NavLink key={item.to} to={item.to} className={({ isActive }) => (isActive ? 'active' : '')}>
          {item.label}
        </NavLink>
      ))}
    </nav>
  )
}

export default BottomNav
