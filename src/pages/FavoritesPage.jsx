import ProductCard from '../components/catalog/ProductCard'

function FavoritesPage({ favoriteProducts, favorites, onToggleFavorite, onOpenDetails, onAddToCart }) {
  return (
    <section className="favorites-page">
      <div className="favorites-hero">
        <div className="section-pill">Saqlanganlar</div>
        <h1 className="favorites-title">Saqlab qo'yilgan mahsulotlar</h1>
        <p className="favorites-subtitle">
          Yoqtirib qo'yilgan kolleksiyalar shu yerda jamlanadi. Bu joydan ularga qaytib ko'rish, tafsilot
          ochish yoki savatga qo'shish mumkin.
        </p>
      </div>

      {!favoriteProducts.length ? (
        <div className="favorites-empty">
          <div className="favorites-empty-card">
            <h2>Hozircha saqlangan mahsulot yo'q</h2>
            <p>Katalogda yurakcha bosilgan mahsulotlar shu yerda chiqadi.</p>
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
