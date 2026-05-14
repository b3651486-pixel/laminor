import { useOutletContext } from 'react-router-dom'
import FavoritesPage from './FavoritesPage'

function FavoritesRoute() {
  const { favoriteProducts, favorites, toggleFavorite, setSelectedProduct, addToCart } = useOutletContext()

  return (
    <FavoritesPage
      favoriteProducts={favoriteProducts}
      favorites={favorites}
      onToggleFavorite={toggleFavorite}
      onOpenDetails={setSelectedProduct}
      onAddToCart={addToCart}
    />
  )
}

export default FavoritesRoute
