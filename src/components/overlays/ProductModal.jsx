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
        <button type="button" className="product-modal-close" onClick={onClose}>
          {t('modal_close', language)}
        </button>

        <div className="product-modal-grid">
          <div className="product-modal-image-container">
            <img src={images[currentImageIndex]} alt={product.name} className="product-modal-image" />
            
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
