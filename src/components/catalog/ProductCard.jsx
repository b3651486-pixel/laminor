import { useState } from 'react'
import { badgeLabel, badgeMap, formatPrice } from '../../data/siteData'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { t } from '../../data/translations'

function ProductCard({ product, listMode, favorites, onToggleFavorite, onOpenDetails, onAddToCart, onQuickOrder, showPrice = true }) {
  const { language } = useLanguage()
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const images = product.images && product.images.length > 0 ? product.images : [product.image]
  const hasMultipleImages = images.length > 1

  const goToPrevious = (e) => {
    e.stopPropagation()
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
  }

  const goToNext = (e) => {
    e.stopPropagation()
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
  }

  return (
    <article 
      className={`product-card ${listMode ? 'list-card' : ''}`}
      role="button"
      tabIndex={0}
      onClick={() => onOpenDetails(product)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onOpenDetails(product)
        }
      }}
    >
      <div className="product-badges">
        <span className={`badge ${badgeMap[product.badge]}`}>{badgeLabel[product.badge]}</span>
      </div>

      <button type="button" className="favorite-btn" onClick={(e) => {
        e.stopPropagation()
        onToggleFavorite(product.id)
      }}>
        {favorites.includes(product.id) ? '♥' : '♡'}
      </button>

      <div className="product-image-wrap">
        <img src={images[currentImageIndex]} alt={product.name} className="product-image" loading="lazy" />
        
        {hasMultipleImages && (
          <>
            <button 
              type="button" 
              className="product-card-carousel-prev"
              onClick={(e) => {
                e.stopPropagation()
                goToPrevious(e)
              }}
              aria-label="Previous image"
            >
              <ChevronLeft size={16} />
            </button>
            <button 
              type="button" 
              className="product-card-carousel-next"
              onClick={(e) => {
                e.stopPropagation()
                goToNext(e)
              }}
              aria-label="Next image"
            >
              <ChevronRight size={16} />
            </button>

            <div className="product-card-indicators">
              {images.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  className={`product-card-indicator ${index === currentImageIndex ? 'active' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation()
                    setCurrentImageIndex(index)
                  }}
                  aria-label={`Image ${index + 1}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="product-body">
        <div className="product-main">
          <div className="product-category">
            {product.category} · {product.thickness}
          </div>
          <h3 className="product-name">{product.name}</h3>
          <div className="product-dims">{product.dims}</div>
          <p className="product-summary">{product.summary}</p>

          <div className={`stock-line ${product.stock <= 12 ? 'low' : ''}`}>
            {product.stock <= 12 ? `Kam qoldi — ${product.stock} ta` : `Omborda — ${product.stock} ta`}
          </div>

          <div className="product-chips">
            {product.tags.map((tag) => (
              <span key={tag} className="chip">
                {tag}
              </span>
            ))}
          </div>

          <div className="color-strip">
            {product.colors.map((color) => (
              <span key={color} className="color-dot" style={{ background: color }} />
            ))}
          </div>
        </div>

        {listMode ? (
          <div className="product-side">
            <div className="product-side-card">
              <div className="product-side-item">
                <span>Zichlik</span>
                <strong>{product.density}</strong>
              </div>
              <div className="product-side-item">
                <span>Standart</span>
                <strong>{product.rating}</strong>
              </div>
              <div className="product-side-item">
                <span>Narx</span>
                {showPrice ? <strong>{formatPrice(product.price)}</strong> : <strong>—</strong>}
              </div>
            </div>

            <div className="product-buttons product-buttons-vertical">
              <button type="button" className="buy-btn subtle" onClick={(e) => {
                e.stopPropagation()
                onAddToCart(product)
              }}>
                {t('btn_add_to_cart', language)}
              </button>
              <button type="button" className="buy-btn" onClick={(e) => {
                e.stopPropagation()
                onQuickOrder(product)
              }}>
                {t('btn_order_now', language)}
              </button>
            </div>
          </div>
        ) : (
          <div className="product-foot">
            {showPrice && <div className="product-price">{formatPrice(product.price)}</div>}
            <div className="product-buttons">
              <button type="button" className="buy-btn subtle" onClick={(e) => {
                e.stopPropagation()
                onAddToCart(product)
              }}>
                {t('btn_add_to_cart', language)}
              </button>
              <button type="button" className="buy-btn" onClick={(e) => {
                e.stopPropagation()
                onQuickOrder(product)
              }}>
                {t('btn_order_now', language)}
              </button>
            </div>
          </div>
        )}
      </div>
    </article>
  )
}

export default ProductCard
