import FancySelect from '../components/ui/FancySelect'
import { FilterGroup, FilterOption } from '../components/ui/FilterControls'
import ProductCard from '../components/catalog/ProductCard'
import { products, sortOptions } from '../data/siteData'

function CatalogPage({
  filters,
  filtersOpen,
  search,
  sortBy,
  viewMode,
  filteredProducts,
  favorites,
  onToggleFilter,
  onToggleTagFilter,
  onResetFilters,
  onSetSearch,
  onSetSortBy,
  onSetViewMode,
  onSetFiltersOpen,
  onToggleFavorite,
  onOpenDetails,
  onAddToCart,
}) {
  return (
    <section className="catalog-page">
      <div className="catalog-hero">
        <div>
          <div className="catalog-badge">Katalog</div>
          <h1 className="catalog-title">Barcha Laminor kolleksiyalari</h1>
          <p className="catalog-subtitle">Qalinlik, tekstura va texnologiya bo'yicha to'liq katalog.</p>
        </div>

        <div className="catalog-stats">
          <div className="catalog-stat">
            <strong>14</strong>
            <span>Model</span>
          </div>
          <div className="catalog-stat">
            <strong>3</strong>
            <span>Kolleksiya</span>
          </div>
          <div className="catalog-stat">
            <strong>AC5</strong>
            <span>33 klass</span>
          </div>
        </div>
      </div>

      <div className="catalog-main">
        <aside className={`catalog-sidebar ${filtersOpen ? 'open' : ''}`}>
          <div className="sidebar-mobile-head">
            <span>Filtrlar</span>
            <button type="button" onClick={() => onSetFiltersOpen(false)}>
              ×
            </button>
          </div>

          <div className="sidebar-label">Filtrlar</div>

          <FilterGroup
            title="Kategoriya"
            action="Tozalash"
            onAction={() => {
              ;['Classic', 'Comfort', 'Grand'].forEach((item) => {
                if (!filters.categories.includes(item)) onToggleFilter('categories', item)
              })
            }}
          >
            {['Classic', 'Comfort', 'Grand'].map((item) => (
              <FilterOption
                key={item}
                label={item}
                count={products.filter((product) => product.category === item).length}
                active={filters.categories.includes(item)}
                onClick={() => onToggleFilter('categories', item)}
              />
            ))}
          </FilterGroup>

          <FilterGroup
            title="Qalinlik"
            action="Tozalash"
            onAction={() => {
              ;['8 mm', '10 mm', '12 mm'].forEach((item) => {
                if (!filters.thicknesses.includes(item)) onToggleFilter('thicknesses', item)
              })
            }}
          >
            {['8 mm', '10 mm', '12 mm'].map((item) => (
              <FilterOption
                key={item}
                label={item}
                count={products.filter((product) => product.thickness === item).length}
                active={filters.thicknesses.includes(item)}
                onClick={() => onToggleFilter('thicknesses', item)}
              />
            ))}
          </FilterGroup>

          <FilterGroup title="Xususiyatlar">
            {['Waterproof', 'Heat-resistant', 'Green Core'].map((item) => (
              <FilterOption
                key={item}
                label={item}
                count={products.filter((product) => product.tags.includes(item)).length}
                active={filters.tags.includes(item)}
                onClick={() => onToggleTagFilter(item)}
              />
            ))}
          </FilterGroup>

          <button type="button" className="reset-filters" onClick={onResetFilters}>
            Barcha filtrlarni tiklash
          </button>
        </aside>

        <div className="catalog-products">
          <div className="catalog-topbar">
            <div className="result-count">
              <span>{filteredProducts.length}</span> ta mahsulot topildi
            </div>

            <div className="catalog-actions-row">
              <input
                value={search}
                onChange={(event) => onSetSearch(event.target.value)}
                className="search-input"
                placeholder="Mahsulot qidirish..."
              />

              <FancySelect value={sortBy} onChange={onSetSortBy} options={sortOptions} className="catalog-sort" />

              <button type="button" className="mobile-filter-btn lg:hidden" onClick={() => onSetFiltersOpen(true)}>
                Filtrlar
              </button>

              <div className="view-switch">
                <button
                  type="button"
                  className={`view-chip ${viewMode === 'grid' ? 'active' : ''}`}
                  onClick={() => onSetViewMode('grid')}
                >
                  Grid
                </button>
                <button
                  type="button"
                  className={`view-chip ${viewMode === 'list' ? 'active' : ''}`}
                  onClick={() => onSetViewMode('list')}
                >
                  List
                </button>
              </div>
            </div>
          </div>

          {!!filters.tags.length && (
            <div className="active-filters">
              {filters.tags.map((tag) => (
                <button key={tag} type="button" className="active-filter-tag" onClick={() => onToggleTagFilter(tag)}>
                  {tag} ×
                </button>
              ))}
            </div>
          )}

          <div className={`product-grid ${viewMode === 'list' ? 'list-mode' : ''}`}>
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                listMode={viewMode === 'list'}
                favorites={favorites}
                onToggleFavorite={onToggleFavorite}
                onOpenDetails={onOpenDetails}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default CatalogPage
