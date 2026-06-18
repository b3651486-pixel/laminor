import { useOutletContext, useNavigate } from 'react-router-dom'
import CatalogPage from './CatalogPage'

function CatalogRoute() {
  const context = useOutletContext()
  const navigate = useNavigate()
  
  const handleQuickOrder = (product) => {
    context.addToCart(product)
    navigate('/contact')
  }
  
  return (
    <CatalogPage
      filters={context.filters}
      filtersOpen={context.filtersOpen}
      filteredProducts={context.filteredProducts}
      search={context.search}
      sortBy={context.sortBy}
      viewMode={context.viewMode}
      favorites={context.favorites}
      onToggleFilter={context.toggleFilter}
      onToggleTagFilter={context.toggleTagFilter}
      onResetFilters={context.resetFilters}
      onSetSearch={context.setSearch}
      onSetSortBy={context.setSortBy}
      onSetViewMode={context.setViewMode}
      onSetFiltersOpen={context.setFiltersOpen}
      onToggleFavorite={context.toggleFavorite}
      onOpenDetails={context.setSelectedProduct}
      onAddToCart={context.addToCart}
      onQuickOrder={handleQuickOrder}
    />
  )
}

export default CatalogRoute
