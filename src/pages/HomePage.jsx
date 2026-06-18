import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { formatPrice, products } from '../data/siteData'
import { useLanguage } from '../context/LanguageContext'
import { t } from '../data/translations'
import glavniyPhoto1 from '../components/glavniy_photo1.jpg'
import glavniyPhoto2 from '../components/glavniy_photo2.jpg'
import glavniyPhoto3 from '../components/glavniy_photo3.jpg'

function HomePage({ onOpenDetails, onAddToCart, onQuickOrder, favorites, onToggleFavorite }) {
  const { language } = useLanguage()
  const featuredProducts = products.slice(0, 4)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  
  // Carousel images - hero background carousel
  const carouselImages = [glavniyPhoto1, glavniyPhoto2, glavniyPhoto3]

  useEffect(() => {
    if (carouselImages.length === 0) return
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % carouselImages.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [carouselImages.length])

  return (
    <>
      <section className="hero-section">
        {/* Carousel Background */}
        <div className="hero-carousel-bg">
          {carouselImages.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`Laminor premium ${index + 1}`}
              className="hero-carousel-image"
              style={{
                opacity: index === currentImageIndex ? 0.8 : 0,
                transition: 'opacity 1s ease-in-out',
              }}
              fetchPriority={index === 0 ? 'high' : 'low'}
            />
          ))}
          <div className="hero-overlay" />
        </div>

        {/* Content - Text Layer */}
        <div className="hero-pattern" />
        <div className="hero-copy">
          <div className="hero-badge">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>{t('hero_badge', language)}</span>
          </div>
          <h1 className="hero-title">
            {t('hero_title_1', language)}
            <span className="text-[var(--color-blue)]"> {t('hero_title_2', language)}</span>
            <span className="hero-outline">{t('hero_title_3', language)}</span>
          </h1>
          <p className="hero-tagline">{t('hero_tagline', language)}</p>
          <p className="hero-description">
            {t('hero_description', language)}
          </p>
          <div className="hero-actions">
            <Link to="/catalog" className="btn-blue">
              {t('hero_btn_catalog', language)}
            </Link>
            <Link to="/about" className="btn-ghost">
              {t('hero_btn_about', language)}
            </Link>
          </div>
          <div className="hero-stats">
            {[
              [t('hero_stat_1', language), t('hero_stat_1_label', language)],
              [t('hero_stat_2', language), t('hero_stat_2_label', language)],
              [t('hero_stat_3', language), t('hero_stat_3_label', language)],
            ].map(([value, label]) => (
              <div key={label} className="hero-stat">
                <div className="hero-stat-value">{value}</div>
                <div className="hero-stat-label">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side Visual - Desktop Only */}
        <div className="hero-visual">
        </div>
      </section>

      <section className="section-white">
        <div className="section-header">
          <div className="section-pill">{language === 'uz' ? 'Biz bilan tanishing' : 'О нас'}</div>
          <h2 className="section-title">
            {t('why_us_title', language)} <span>{t('why_us_title_blue', language)}</span>
          </h2>
          <p className="section-subtitle">
            {t('why_us_subtitle', language)}
          </p>
        </div>

        <div className="why-grid">
          {[
            { title: t('why_us_1', language), description: t('why_us_1_desc', language) },
            { title: t('why_us_2', language), description: t('why_us_2_desc', language) },
            { title: t('why_us_3', language), description: t('why_us_3_desc', language) },
            { title: t('why_us_4', language), description: t('why_us_4_desc', language) },
          ].map((item) => (
            <article key={item.title} className="why-card">
              <h3 className="why-title">{item.title}</h3>
              <p className="why-description">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-bg">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-8 px-4 md:px-10">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="section-pill">{t('featured_subtitle', language)}</div>
              <h2 className="section-title left">
                {t('featured_title', language)} <span>{t('featured_subtitle_blue', language)}</span>
              </h2>
            </div>
            <Link to="/catalog" className="see-all-btn">
              {t('featured_see_all', language)}
            </Link>
          </div>

          <div className="preview-grid">
            {featuredProducts.map((product) => (
              <article 
                key={product.id} 
                className="preview-card"
                role="button"
                tabIndex={0}
                onClick={() => onOpenDetails(product)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onOpenDetails(product)
                  }
                }}
              >
                <button type="button" className="favorite-btn" onClick={(e) => {
                  e.stopPropagation()
                  onToggleFavorite(product.id)
                }}>
                  {favorites.includes(product.id) ? '♥' : '♡'}
                </button>
                <img src={product.image} alt={product.name} className="preview-image" loading="lazy" />
                <div className="preview-body">
                  <div className="preview-category">{product.category}</div>
                  <div className="preview-name">{product.name}</div>
                  <div className="preview-dims">{product.dims}</div>
                  <div className="preview-footer">
                    <div className="preview-price">{formatPrice(product.price)}</div>
                    <div className="flex gap-2">
                      <button type="button" className="preview-btn subtle" onClick={(e) => {
                        e.stopPropagation()
                        onAddToCart(product)
                      }}>
                        {t('btn_add_to_cart', language)}
                      </button>
                      <button type="button" className="preview-btn" onClick={(e) => {
                        e.stopPropagation()
                        onQuickOrder(product)
                      }}>
                        {t('btn_order_now', language)}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-24 md:px-10">
        <div className="cta-banner">
          <div className="cta-copy">
            <h2 className="cta-title">{t('cta_title', language)}</h2>
            <p className="cta-subtitle">
              {t('cta_subtitle', language)}
            </p>
          </div>
          <div className="cta-actions">
            <Link to="/catalog" className="btn-white">
              {t('cta_btn_catalog', language)}
            </Link>
            <Link to="/contact" className="btn-outline">
              {t('cta_btn_contact', language)}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default HomePage
