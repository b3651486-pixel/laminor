import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import Header from '../components/layout/Header'
import MobileMenu from '../components/layout/MobileMenu'
import Footer from '../components/layout/Footer'
import CartPanel from '../components/overlays/CartPanel'
import ProductModal from '../components/overlays/ProductModal'
import { contactGoals, defaultFilters, products } from '../data/siteData'
import { useLanguage } from '../context/LanguageContext'
import { t } from '../data/translations'

function MainLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const { language } = useLanguage()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [viewMode, setViewMode] = useState('grid')
  const [sortBy, setSortBy] = useState('popular')
  const [search, setSearch] = useState('')
  const [favorites, setFavorites] = useState([])
  const [filters, setFilters] = useState(defaultFilters)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [cart, setCart] = useState([])
  const [contactStatus, setContactStatus] = useState('idle')
  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    email: '',
    goal: contactGoals[0].value,
    message: '',
  })

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(''), 2600)
    return () => window.clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    document.body.style.overflow =
      cartOpen || filtersOpen || mobileMenuOpen || selectedProduct ? 'hidden' : 'auto'

    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [cartOpen, filtersOpen, mobileMenuOpen, selectedProduct])

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)
  const cartTotal = cart.reduce((sum, item) => sum + item.qty * item.price, 0)
  const favoriteProducts = useMemo(
    () => products.filter((product) => favorites.includes(product.id)),
    [favorites],
  )

  const filteredProducts = useMemo(() => {
    const normalized = search.trim().toLowerCase()

    const result = products.filter((product) => {
      const categoryMatch = filters.categories.includes(product.category)
      const thicknessMatch = filters.thicknesses.includes(product.thickness)
      const tagMatch = !filters.tags.length || filters.tags.every((tag) => product.tags.includes(tag))
      const searchMatch =
        !normalized ||
        product.name.toLowerCase().includes(normalized) ||
        product.category.toLowerCase().includes(normalized) ||
        product.tags.some((tag) => tag.toLowerCase().includes(normalized))

      return categoryMatch && thicknessMatch && tagMatch && searchMatch
    })

    if (sortBy === 'cheap') return [...result].sort((a, b) => a.price - b.price)
    if (sortBy === 'premium') return [...result].sort((a, b) => b.price - a.price)
    if (sortBy === 'stock') return [...result].sort((a, b) => b.stock - a.stock)

    return [...result].sort((a, b) => {
      const scoreA = (a.badge === 'hot' ? 4 : a.badge === 'new' ? 3 : a.badge === 'eco' ? 2 : 1) + a.stock / 100
      const scoreB = (b.badge === 'hot' ? 4 : b.badge === 'new' ? 3 : b.badge === 'eco' ? 2 : 1) + b.stock / 100
      return scoreB - scoreA
    })
  }, [filters, search, sortBy])

  const pushToast = (message) => setToast(message)

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) => (item.id === product.id ? { ...item, qty: item.qty + 1 } : item))
      }
      return [...prev, { ...product, qty: 1 }]
    })
    pushToast(`"${product.name}" ${t('toast_added_to_cart', language)}`)
  }

  const changeQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0),
    )
  }

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id))
    pushToast(t('toast_removed_from_cart', language))
  }

  const toggleFavorite = (id) => {
    const product = products.find((item) => item.id === id)
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      pushToast(prev.includes(id) ? t('toast_removed_favorite', language) : `"${product?.name}" ${t('toast_saved', language)}`)
      return next
    })
  }

  const toggleFilter = (group, value) => {
    setFilters((prev) => {
      const current = prev[group]
      const next = current.includes(value) ? current.filter((item) => item !== value) : [...current, value]
      return { ...prev, [group]: next.length ? next : [value] }
    })
  }

  const toggleTagFilter = (tag) => {
    setFilters((prev) => {
      const current = prev.tags
      const next = current.includes(tag) ? current.filter((item) => item !== tag) : [...current, tag]
      return { ...prev, tags: next }
    })
  }

  const resetFilters = () => {
    setFilters(defaultFilters)
    setSearch('')
    setSortBy('popular')
    pushToast(t('toast_filters_reset', language))
  }

  const handleContactChange = (event) => {
    const { name, value } = event.target
    setContactForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleContactGoalChange = (goal) => {
    setContactForm((prev) => ({ ...prev, goal }))
  }

  const submitContact = () => {
    if (!contactForm.name.trim() || !contactForm.phone.trim()) {
      pushToast(t('toast_enter_name_phone', language))
      return
    }

    setContactStatus('loading')

    window.setTimeout(() => {
      setContactStatus('sent')
      pushToast(t('toast_message_received', language))
    }, 1100)
  }

  const handleCheckout = () => {
    if (!cart.length) {
      pushToast(t('toast_empty_cart', language))
      return
    }

    setCartOpen(false)
    navigate('/contact')
    
    // Always scroll to top
    setTimeout(() => {
      window.scrollTo(0, 0)
    }, 100)
    
    setContactForm((prev) => ({
      ...prev,
      goal: 'Buyurtma berish',
      message: `Buyurtma: ${cart.map((item) => `${item.name} x${item.qty}`).join(', ')}`,
    }))
    pushToast(t('toast_order_prepared', language))
  }

  const handleQuickOrderFromModal = (product) => {
    // Add single item, close modal, navigate to contact and prefill order message
    addToCart(product)
    setSelectedProduct(null)
    navigate('/contact')
    
    // Always scroll to top
    setTimeout(() => {
      window.scrollTo(0, 0)
    }, 100)
    
    setContactForm((prev) => ({
      ...prev,
      goal: 'Buyurtma berish',
      message: `Buyurtma: ${product.name} x1`,
    }))
    pushToast(t('toast_order_prepared', language))
  }

  const overlayOpen = cartOpen || filtersOpen || mobileMenuOpen || selectedProduct

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg)] text-[var(--color-text)]">
      <Header
        cartCount={cartCount}
        favoritesCount={favorites.length}
        onOpenCart={() => setCartOpen(true)}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
      />

      <MobileMenu open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      <main className="flex-1 pt-16">
        <Outlet
          context={{
            cart,
            favorites,
            favoriteProducts,
            filters,
            filtersOpen,
            filteredProducts,
            search,
            sortBy,
            viewMode,
            contactForm,
            contactStatus,
            addToCart,
            toggleFavorite,
            toggleFilter,
            toggleTagFilter,
            resetFilters,
            setFiltersOpen,
            setSearch,
            setSortBy,
            setViewMode,
            setSelectedProduct,
            handleContactChange,
            handleContactGoalChange,
            submitContact,
          }}
        />
      </main>

      <Footer />

      <div
        className={`cart-overlay ${overlayOpen ? 'open' : ''}`}
        onClick={() => {
          setCartOpen(false)
          setFiltersOpen(false)
          setSelectedProduct(null)
          setMobileMenuOpen(false)
        }}
      />

      <CartPanel
        cart={cart}
        cartCount={cartCount}
        cartTotal={cartTotal}
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onChangeQty={changeQty}
        onRemove={removeFromCart}
        onCheckout={handleCheckout}
      />

      <ProductModal
        product={selectedProduct}
        favorites={favorites}
        onClose={() => setSelectedProduct(null)}
        onToggleFavorite={toggleFavorite}
        onAddToCart={addToCart}
        onQuickOrder={handleQuickOrderFromModal}
      />

      <div className={`toast ${toast ? 'show' : ''}`}>{toast}</div>
    </div>
  )
}

export default MainLayout
