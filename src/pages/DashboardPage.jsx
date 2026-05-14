import { formatPrice, products } from '../data/siteData'

function DashboardPage({ cart, favorites, contactStatus }) {
  const totalRevenue = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  const lowStockProducts = products.filter((product) => product.stock <= 12)

  return (
    <section className="dashboard-page">
      <div className="dashboard-head">
        <div>
          <div className="section-pill">Dashboard</div>
          <h1 className="dashboard-title">Laminor boshqaruv paneli</h1>
          <p className="dashboard-subtitle">
            Mahsulotlar, savat faolligi va sayt bo'yicha tezkor ko'rsatkichlar bir joyda.
          </p>
        </div>
      </div>

      <div className="dashboard-stats">
        <div className="dashboard-card">
          <span>Mahsulotlar</span>
          <strong>{products.length}</strong>
          <p>Katalogdagi jami model soni</p>
        </div>
        <div className="dashboard-card">
          <span>Saqlanganlar</span>
          <strong>{favorites.length}</strong>
          <p>Foydalanuvchi yoqtirgan mahsulotlar</p>
        </div>
        <div className="dashboard-card">
          <span>Savat summasi</span>
          <strong>{formatPrice(totalRevenue)}</strong>
          <p>Joriy savat bo'yicha umumiy summa</p>
        </div>
        <div className="dashboard-card">
          <span>Forma holati</span>
          <strong>{contactStatus === 'sent' ? 'Tayyor' : 'Kutilmoqda'}</strong>
          <p>Aloqa formasi yuborilishi bo'yicha status</p>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-panel">
          <div className="dashboard-panel-head">
            <h2>Kam qolayotgan mahsulotlar</h2>
            <span>{lowStockProducts.length} ta</span>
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
                <span className="dashboard-badge">{product.stock} ta</span>
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard-panel">
          <div className="dashboard-panel-head">
            <h2>Savatdagi mahsulotlar</h2>
            <span>{cart.length} ta</span>
          </div>

          <div className="dashboard-list">
            {!cart.length ? (
              <div className="dashboard-empty">Hozircha savatda mahsulot yo'q</div>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="dashboard-row">
                  <img src={item.image} alt={item.name} className="dashboard-thumb" loading="lazy" />
                  <div>
                    <strong>{item.name}</strong>
                    <p>
                      {item.qty} dona · {formatPrice(item.price)}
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
