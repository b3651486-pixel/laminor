import { formatPrice, products } from '../data/siteData'
import { useLanguage } from '../context/LanguageContext'
import { t } from '../data/translations'

function DashboardPage({ cart, favorites, contactStatus }) {
  const { language } = useLanguage()
  const totalRevenue = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  const lowStockProducts = products.filter((product) => product.stock <= 12)

  return (
    <section className="dashboard-page">
      <div className="dashboard-head">
        <div>
          <div className="section-pill">{t('dashboard_pill', language)}</div>
          <h1 className="dashboard-title">{t('dashboard_title', language)}</h1>
          <p className="dashboard-subtitle">
            {t('dashboard_subtitle', language)}
          </p>
        </div>
      </div>

      <div className="dashboard-stats">
        <div className="dashboard-card">
          <span>{t('dashboard_card_products', language)}</span>
          <strong>{products.length}</strong>
          <p>{t('dashboard_card_products_desc', language)}</p>
        </div>
        <div className="dashboard-card">
          <span>{t('dashboard_card_favorites', language)}</span>
          <strong>{favorites.length}</strong>
          <p>{t('dashboard_card_favorites_desc', language)}</p>
        </div>
        <div className="dashboard-card">
          <span>{t('dashboard_card_cart', language)}</span>
          <strong>{formatPrice(totalRevenue)}</strong>
          <p>{t('dashboard_card_cart_desc', language)}</p>
        </div>
        <div className="dashboard-card">
          <span>{t('dashboard_card_contact_status', language)}</span>
          <strong>
            {contactStatus === 'sent'
              ? t('dashboard_card_contact_status_ready', language)
              : t('dashboard_card_contact_status_pending', language)}
          </strong>
          <p>{t('dashboard_card_contact_status_desc', language)}</p>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-panel">
          <div className="dashboard-panel-head">
            <h2>{t('dashboard_low_stock', language)}</h2>
            <span>
              {lowStockProducts.length} {t('dashboard_low_stock_count', language)}
            </span>
          </div>

          <div className="dashboard-list">
            {lowStockProducts.map((product) => (
              <div key={product.id} className="dashboard-row">
                <img src={product.image} alt={product.name} className="dashboard-thumb" loading="lazy" />
                <div>
                  <strong>{product.name}</strong>
                  <p>
                    {product.category} · {product.dims}
                  </p>
                </div>
                <span className="dashboard-badge">
                  {product.stock} {t('dashboard_quantity', language)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard-panel">
          <div className="dashboard-panel-head">
            <h2>{t('dashboard_cart_items', language)}</h2>
            <span>{cart.length} {t('dashboard_low_stock_count', language)}</span>
          </div>

          <div className="dashboard-list">
            {!cart.length ? (
              <div className="dashboard-empty">{t('dashboard_empty_cart', language)}</div>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="dashboard-row">
                  <img src={item.image} alt={item.name} className="dashboard-thumb" loading="lazy" />
                  <div>
                    <strong>{item.name}</strong>
                    <p>
                      {item.qty} {t('dashboard_quantity', language)} · {formatPrice(item.price)}
                    </p>
                  </div>
                  <span className="dashboard-badge dark">{formatPrice(item.qty * item.price)}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default DashboardPage
