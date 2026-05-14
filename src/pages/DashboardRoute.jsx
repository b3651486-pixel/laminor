import { useOutletContext } from 'react-router-dom'
import DashboardPage from './DashboardPage'

function DashboardRoute() {
  const { cart, favorites, contactStatus } = useOutletContext()
  return <DashboardPage cart={cart} favorites={favorites} contactStatus={contactStatus} />
}

export default DashboardRoute
