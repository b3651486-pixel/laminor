import { useOutletContext, useNavigate } from 'react-router-dom'
import HomePage from './HomePage'
import { useLanguage } from '../context/LanguageContext'

function HomeRoute() {
  const { setSelectedProduct, addToCart, favorites, toggleFavorite, setCart } = useOutletContext()
  const { language } = useLanguage()
  const navigate = useNavigate()
  
  const handleQuickOrder = (product) => {
    addToCart(product)
    navigate('/contact')
  }
  
  return <HomePage onOpenDetails={setSelectedProduct} onAddToCart={addToCart} onQuickOrder={handleQuickOrder} favorites={favorites} onToggleFavorite={toggleFavorite} />
}

export default HomeRoute
