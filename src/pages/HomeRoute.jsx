import { useOutletContext } from 'react-router-dom'
import HomePage from './HomePage'

function HomeRoute() {
  const { setSelectedProduct, addToCart } = useOutletContext()
  return <HomePage onOpenDetails={setSelectedProduct} onAddToCart={addToCart} />
}

export default HomeRoute
