import FancySelect from '../components/ui/FancySelect'
import { FilterGroup, FilterOption } from '../components/ui/FilterControls'
import ProductCard from '../components/catalog/ProductCard'
import { products, sortOptions } from '../data/siteData'
import { useLanguage } from '../context/LanguageContext'
import { t } from '../data/translations'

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
  onQuickOrder,
}) {
  const { language } = useLanguage()

  const allCategories = ['Classic', 'Comfort', 'Grand']
  const allThicknesses = ['8 mm', '10 mm', '12 mm']
  const allTags = ['Waterproof', 'Heat-resistant', 'Green Core']
  
  const categoryNames = {
    'Classic': t('category_classic', language),
    'Comfort': t('category_comfort', language),
    'Grand': t('category_grand', language),
  }
  
  const tagNames = {
    'Waterproof': t('feature_waterproof', language),
    'Heat-resistant': t('feature_heat_resistant', language),
    'Green Core': t('feature_green_core', language),
  }

  return (
    <section className="catalog-page">
      <div className="catalog-hero">
        <div>
          <div className="catalog-badge">{t('catalog_badge', language)}</div>
          <h1 className="catalog-title">{t('catalog_title', language)}</h1>
          <p className="catalog-subtitle">{t('catalog_subtitle', language)}</p>
        </div>

        <div className="catalog-stats">
          <div className="catalog-stat">
            <strong>{products.length}</strong>
            <span>{t('catalog_stat_1', language)}</span>
          </div>
          <div className="catalog-stat">
            <strong>{allCategories.length}</strong>
            <span>{t('catalog_stat_2', language)}</span>
          </div>
          <div className="catalog-stat">
            <strong>AC5</strong>
            <span>{t('catalog_stat_3', language)}</span>
          </div>
        </div>
      </div>

      <div className="catalog-main">
        <aside className={`catalog-sidebar ${filtersOpen ? 'open' : ''}`}>
          <div className="sidebar-mobile-head">
            <span>{t('catalog_filters', language)}</span>
            <button type="button" onClick={() => onSetFiltersOpen(false)}>×</button>
          </div>

          <FilterGroup
            title={t('catalog_filter_category', language)}
            action={t('catalog_filter_clear', language)}
            onAction={() => onResetFilters()}
          >
            {allCategories.map((item) => (
              <FilterOption
                key={item}
                label={categoryNames[item]}
                count={products.filter((p) => p.category === item).length}
                active={filters.categories.includes(item)}
                onClick={() => onToggleFilter('categories', item)}
              />
            ))}
          </FilterGroup>

          <FilterGroup
            title={t('catalog_filter_thickness', language)}
            action={t('catalog_filter_clear', language)}
            onAction={() => onResetFilters()}
          >
            {allThicknesses.map((item) => (
              <FilterOption
                key={item}
                label={item}
                count={products.filter((p) => p.thickness === item).length}
                active={filters.thicknesses.includes(item)}
                onClick={() => onToggleFilter('thicknesses', item)}
              />
            ))}
          </FilterGroup>

          <FilterGroup title={t('catalog_filter_features', language)}>
            {allTags.map((item) => (
              <FilterOption
                key={item}
                label={tagNames[item]}
                count={products.filter((p) => p.tags.includes(item)).length}
                active={filters.tags.includes(item)}
                onClick={() => onToggleTagFilter(item)}
              />
            ))}
          </FilterGroup>

          <button type="button" className="reset-filters" onClick={onResetFilters}>
            {t('catalog_reset_filters', language)}
          </button>
        </aside>

        <div className="catalog-products">
          <div className="catalog-topbar">
            <div className="result-count">
              <span>{filteredProducts.length}</span> {t('catalog_result_count', language)}
            </div>

            <div className="catalog-actions-row">
              <input
                value={search}
                onChange={(e) => onSetSearch(e.target.value)}
                className="search-input"
                placeholder={t('catalog_search_placeholder', language)}
              />

              <FancySelect value={sortBy} onChange={onSetSortBy} options={sortOptions} />

              <button className="mobile-filter-btn" onClick={() => onSetFiltersOpen(true)}>
                {t('catalog_filter_btn', language)}
              </button>

              <div className="view-switch">
                <button className={viewMode === 'grid' ? 'active' : ''} onClick={() => onSetViewMode('grid')}>
                  Grid
                </button>
                <button className={viewMode === 'list' ? 'active' : ''} onClick={() => onSetViewMode('list')}>
                  List
                </button>
              </div>
            </div>
          </div>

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
                onQuickOrder={onQuickOrder}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default CatalogPage