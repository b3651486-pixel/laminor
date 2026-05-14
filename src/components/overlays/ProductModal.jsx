import { formatPrice } from '../../data/siteData'

function ProductModal({ product, favorites, onClose, onToggleFavorite, onAddToCart }) {
  if (!product) return null

  return (
    <div className="product-modal open">
      <div className="product-modal-card">
        <button type="button" className="product-modal-close" onClick={onClose}>
          ×
        </button>

        <div className="product-modal-grid">
          <img src={product.image} alt={product.name} className="product-modal-image" />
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
