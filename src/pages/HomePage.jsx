import { Link } from 'react-router-dom'
import { brandAssets, formatPrice, products, whyUs } from '../data/siteData'

function HomePage({ onOpenDetails, onAddToCart }) {
  const featuredProducts = products.slice(0, 3)

  return (
    <>
      <section className="hero-section">
        <div className="hero-pattern" />
        <div className="hero-copy">
          <div className="hero-badge">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>Premium sifatli pol qoplamalari</span>
          </div>
          <h1 className="hero-title">
            Laminor
            <span className="text-[var(--color-blue)]"> premium</span>
            <span className="hero-outline">makon yaratadi</span>
          </h1>
          <p className="hero-tagline">Mustahkam. Chiroyli. Ishonchli.</p>
          <p className="hero-description">
            Biz har bir uyda qulaylik va sifatni yaratamiz. 13 yildan ortiq tajriba, zamonaviy
            texnologiyalar va yuqori sifatli xom ashyo bilan Laminor minglab mijozlar ishonchini
            qozongan premium pol qoplamalari brendidir.
          </p>
          <div className="hero-actions">
            <Link to="/catalog" className="btn-blue">
              Katalogni ko'rish
            </Link>
            <Link to="/about" className="btn-ghost">
              Biz haqimizda
            </Link>
          </div>
          <div className="hero-stats">
            {[
              ['13+', 'YIL TAJRIBA'],
              ['860', 'HDF ZICHLIGI'],
              ['AC5', '33 KLASS'],
            ].map(([value, label]) => (
              <div key={label} className="hero-stat">
                <div className="hero-stat-value">{value}</div>
                <div className="hero-stat-label">{label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <img
            src={brandAssets.heroInterior}
            alt="Laminor interior"
            className="h-full w-full object-cover opacity-80"
            fetchPriority="high"
          />
          <div className="hero-overlay" />
          <div className="hero-product-card">
            <div className="hero-product-label">Flagship Series</div>
            <div className="hero-product-name">Grand 12 mm</div>
            <div className="space-y-2">
              <div className="hero-product-row">
                <span>O'lcham</span>
                <span>1220×400×12 mm</span>
              </div>
              <div className="hero-product-row">
                <span>Asos</span>
                <span>Green Core</span>
              </div>
              <div className="hero-product-row">
                <span>Mustahkamlik</span>
                <span>AC5 / 33</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-white">
        <div className="section-header">
          <div className="section-pill">Biz bilan tanishing</div>
          <h2 className="section-title">
            Har bir uyda <span>qulaylik va sifat</span>
          </h2>
          <p className="section-subtitle">
            Barcha mahsulotlar xalqaro sifat standartlariga javob beradi va qat'iy nazoratdan o'tadi.
          </p>
        </div>

        <div className="why-grid">
          {whyUs.map((item) => (
            <article key={item.title} className="why-card">
              <div className="why-icon">{item.icon}</div>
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
              <div className="section-pill">Mashhur mahsulotlar</div>
              <h2 className="section-title left">
                Sotuvga tayyor <span>premium kolleksiya</span>
              </h2>
            </div>
            <Link to="/catalog" className="see-all-btn">
              Barchasini ko'rish
            </Link>
          </div>

          <div className="preview-grid">
            {featuredProducts.map((product) => (
              <article key={product.id} className="preview-card">
                <img src={product.image} alt={product.name} className="preview-image" loading="lazy" />
                <div className="preview-body">
                  <div className="preview-category">{product.category}</div>
                  <div className="preview-name">{product.name}</div>
                  <div className="preview-dims">{product.dims}</div>
                  <div className="preview-footer">
                    <div className="preview-price">{formatPrice(product.price)}</div>
                    <div className="flex gap-2">
                      <button type="button" className="preview-btn subtle" onClick={() => onOpenDetails(product)}>
                        Ko'rish
                      </button>
                      <button type="button" className="preview-btn" onClick={() => onAddToCart(product)}>
                        Savatga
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
            <h2 className="cta-title">Zamonaviy interyer uchun ishonchli pol qoplamasi kerakmi?</h2>
            <p className="cta-subtitle">
              Sizning loyiha, showroom yoki savdo uchun eng mos Laminor kolleksiyasini bir joyda jamladik.
            </p>
          </div>
          <div className="cta-actions">
            <Link to="/catalog" className="btn-white">
              Katalogga o'tish
            </Link>
            <Link to="/contact" className="btn-outline">
              Bog'lanish
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default HomePage
