import { badgeLabel, badgeMap, formatPrice } from '../../data/siteData'

function ProductCard({ product, listMode, favorites, onToggleFavorite, onOpenDetails, onAddToCart }) {
  return (
    <article className={`product-card ${listMode ? 'list-card' : ''}`}>
      <div className="product-badges">
        <span className={`badge ${badgeMap[product.badge]}`}>{badgeLabel[product.badge]}</span>
      </div>

      <button type="button" className="favorite-btn" onClick={() => onToggleFavorite(product.id)}>
        {favorites.includes(product.id) ? '♥' : '♡'}
      </button>

      <div className="product-image-wrap">
        <img src={product.image} alt={product.name} className="product-image" loading="lazy" />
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
                <strong>{formatPrice(product.price)}</strong>
              </div>
            </div>

            <div className="product-buttons product-buttons-vertical">
              <button type="button" className="buy-btn subtle" onClick={() => onOpenDetails(product)}>
                Tafsilot
              </button>
              <button type="button" className="buy-btn" onClick={() => onAddToCart(product)}>
                Savatga qo'shish
              </button>
            </div>
          </div>
        ) : (
          <div className="product-foot">
            <div className="product-price">{formatPrice(product.price)}</div>
            <div className="product-buttons">
              <button type="button" className="buy-btn subtle" onClick={() => onOpenDetails(product)}>
                Tafsilot
              </button>
              <button type="button" className="buy-btn" onClick={() => onAddToCart(product)}>
                Sotib olish
              </button>
            </div>
          </div>
        )}
      </div>
    </article>
  )
}

export default ProductCard
