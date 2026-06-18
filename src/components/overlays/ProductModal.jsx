import { useState } from 'react'
import { formatPrice } from '../../data/siteData'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { t } from '../../data/translations'

function ProductModal({ product, favorites, onClose, onToggleFavorite, onAddToCart }) {
  const { language } = useLanguage()
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  if (!product) return null

  const images = product.images && product.images.length > 0 ? product.images : [product.image]
  const hasMultipleImages = images.length > 1

  const goToPrevious = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
  }

  const goToNext = () => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
  }

  const goToImage = (index) => {
    setCurrentImageIndex(index)
  }

  return (
    <div className="product-modal open">
      <div className="product-modal-card">
        <div className="product-modal-top-actions">
          <button type="button" className="product-modal-close" onClick={onClose}>
            {t('modal_close', language)}
          </button>
        </div>

        <div className="product-modal-grid">
          <div className="product-modal-image-container">
            <img src={images[currentImageIndex]} alt={product.name} className="product-modal-image" />

            <button
              type="button"
              className="product-modal-fav"
              onClick={() => onToggleFavorite(product.id)}
              aria-pressed={favorites.includes(product.id)}
              aria-label={favorites.includes(product.id) ? 'Saqlangan' : 'Saqlash'}
              title={favorites.includes(product.id) ? 'Saqlangan' : 'Saqlash'}
            >
              {favorites.includes(product.id) ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 6 3.99 4 6.5 4c1.74 0 3.41.81 4.5 2.09C12.09 4.81 13.76 4 15.5 4 18.01 4 20 6 20 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M20.8 4.6a5.5 5.5 0 0 0-7.78 0L12 5.6l-1.02-1A5.5 5.5 0 0 0 3.2 4.6 5.5 5.5 0 0 0 3.2 13.4L12 21l8.8-7.6a5.5 5.5 0 0 0 0-8.8z" />
                </svg>
              )}
            </button>
            
            {hasMultipleImages && (
              <>
                <button 
                  type="button" 
                  className="product-modal-carousel-prev"
                  onClick={goToPrevious}
                  aria-label="Previous image"
                >
                  <ChevronLeft size={20} />
                </button>
                <button 
                  type="button" 
                  className="product-modal-carousel-next"
                  onClick={goToNext}
                  aria-label="Next image"
                >
                  <ChevronRight size={20} />
                </button>

                <div className="product-modal-thumbnails">
                  {images.map((img, index) => (
                    <button
                      key={index}
                      type="button"
                      className={`product-modal-thumbnail ${index === currentImageIndex ? 'active' : ''}`}
                      onClick={() => goToImage(index)}
                      aria-label={`Image ${index + 1}`}
                      style={{ backgroundImage: `url(${img})` }}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          <div>
            <div className="product-category">
              {product.category} · {product.thickness}
            </div>
            <h3 className="product-modal-title">{product.name}</h3>
            <p className="product-modal-text">{product.summary}</p>

            <div className="product-modal-specs">
              <div>
                <span>O'lcham</span>
                <strong>{product.dims}</strong>
              </div>
              <div>
                <span>Zichlik</span>
                <strong>{product.density}</strong>
              </div>
              <div>
                <span>Standart</span>
                <strong>{product.rating}</strong>
              </div>
            </div>

            <div className="product-chips">
              {product.tags.map((tag) => (
                <span key={tag} className="chip">
                  {tag}
                </span>
              ))}
            </div>

            <div className="product-modal-foot">
              <div className="product-price">{formatPrice(product.price)}</div>
              <div className="product-buttons">
                <button type="button" className="buy-btn subtle" onClick={() => onToggleFavorite(product.id)}>
                  {favorites.includes(product.id) ? 'Saqlangan' : "Saqlash"}
                </button>
                <button type="button" className="buy-btn" onClick={() => onAddToCart(product)}>
                  Savatga qo'shish
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductModal
