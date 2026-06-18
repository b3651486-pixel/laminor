import { useLanguage } from '../context/LanguageContext'
import { t } from '../data/translations'
import ProductCard from '../components/catalog/ProductCard'

function FavoritesPage({ favoriteProducts, favorites, onToggleFavorite, onOpenDetails, onAddToCart }) {
  const { language } = useLanguage()

  return (
    <section className="favorites-page">
      <div className="favorites-hero">
        <div className="section-pill">{t('favorites_pill', language)}</div>
        <h1 className="favorites-title">{t('favorites_title', language)}</h1>
        <p className="favorites-subtitle">
          {t('favorites_subtitle', language)}
        </p>
      </div>

      {!favoriteProducts.length ? (
        <div className="favorites-empty">
          <div className="favorites-empty-card">
            <h2>{t('favorites_empty_title', language)}</h2>
            <p>{t('favorites_empty_text', language)}</p>
          </div>
        </div>
      ) : (
        <div className="favorites-grid">
          {favoriteProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              listMode={false}
              favorites={favorites}
              onToggleFavorite={onToggleFavorite}
              onOpenDetails={onOpenDetails}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default FavoritesPage
