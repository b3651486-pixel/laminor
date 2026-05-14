import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { formatPrice } from '../data/siteData'

// Import product images
import classicOne from '../components/1/1.jpg'
import classicTwo from '../components/2/2.jpg'
import classicThree from '../components/3/3.png'
import classicFour from '../components/4/4.jpg'
import comfortOne from '../components/5/5.jpg'
import comfortTwo from '../components/6/6.jpg'
import comfortThree from '../components/7/15.jpg'
import comfortFour from '../components/8/8.jpg'
import comfortFive from '../components/9/9.jpg'
import grandOne from '../components/10/10.jpg'
import grandTwo from '../components/11/11.jpg'
import grandThree from '../components/12/12.jpg'
import grandFour from '../components/13/16.jpg'
import grandFive from '../components/14/14.jpg'

const initialProducts = [
  {
    id: 1,
    category: 'Classic',
    name: 'Natural Oak 161',
    dims: '1220×240×8 mm',
    thickness: '8 mm',
    price: 118000,
    image: classicOne,
    density: 'HDF / 860 kg/m3',
    rating: 'AC5 / 33 klass',
    summary: "Yengil va universal interyerlar uchun toza chiziqli, tabiiy ko'rinishdagi yechim.",
    tags: ['Waterproof', 'Heat-resistant'],
    colors: ['#d8c3a7', '#b99e7f'],
    stock: 26,
    badge: 'new',
  },
  {
    id: 2,
    category: 'Classic',
    name: 'Soft Beige 165',
    dims: '1220×240×8 mm',
    thickness: '8 mm',
    price: 121000,
    image: classicTwo,
    density: 'HDF / 860 kg/m3',
    rating: 'AC5 / 33 klass',
    summary: 'Bej ohangli premium tekstura, kvartira va showroomlar uchun juda mos.',
    tags: ['EIR Surface', 'U-Groove'],
    colors: ['#cab090', '#ede1cf'],
    stock: 14,
    badge: 'hot',
  },
  {
    id: 3,
    category: 'Classic',
    name: 'Modern Grain 163',
    dims: '1220×240×8 mm',
    thickness: '8 mm',
    price: 124000,
    image: classicThree,
    density: 'HDF / 860 kg/m3',
    rating: 'AC5 / 33 klass',
    summary: "Klassik yog'och fakturasini zamonaviy ko'rinish bilan birlashtirgan model.",
    tags: ['Waterproof', 'Durable'],
    colors: ['#8d7252', '#b09272'],
    stock: 18,
    badge: 'eco',
  },
  {
    id: 4,
    category: 'Classic',
    name: 'Light Harmony 1610',
    dims: '1220×240×8 mm',
    thickness: '8 mm',
    price: 119000,
    image: classicFour,
    density: 'HDF / 860 kg/m3',
    rating: 'AC5 / 33 klass',
    summary: "Yorug' interyerlar uchun nafis, tinch va sotuvda oson tavsiya qilinadigan rang.",
    tags: ['Wax Coating', 'Easy Care'],
    colors: ['#b79a80', '#dbc3b0'],
    stock: 31,
    badge: 'sale',
  },
  {
    id: 5,
    category: 'Comfort',
    name: 'Warm Cedar 063',
    dims: '1220×240×10 mm',
    thickness: '10 mm',
    price: 143000,
    image: comfortOne,
    density: 'HDF / 860 kg/m3',
    rating: 'AC5 / 33 klass',
    summary: "Qalinroq struktura va issiq rang bilan uy interyeriga boyroq hissiyot beradi.",
    tags: ['Heat-resistant', 'Waterproof'],
    colors: ['#7d5e43', '#aa8665'],
    stock: 22,
    badge: 'new',
  },
  {
    id: 6,
    category: 'Comfort',
    name: 'Nordic Sand 062',
    dims: '1220×240×10 mm',
    thickness: '10 mm',
    price: 145000,
    image: comfortTwo,
    density: 'HDF / 860 kg/m3',
    rating: 'AC5 / 33 klass',
    summary: "Minimalist va premium ko'rinish uchun skandinav uslubidagi rang balansi.",
    tags: ['EIR Surface', 'Premium Touch'],
    colors: ['#99816d', '#cfb79f'],
    stock: 19,
    badge: 'eco',
  },
  {
    id: 7,
    category: 'Comfort',
    name: 'French Chevron 1262',
    dims: '1220×240×10 mm',
    thickness: '10 mm',
    price: 151000,
    image: comfortThree,
    density: 'HDF / 860 kg/m3',
    rating: 'AC5 / 33 klass',
    summary: "Naqshli premium joylar va dizayn loyihalari uchun kuchli vizual aksent.",
    tags: ['Designer', 'U-Groove'],
    colors: ['#8f6f54', '#c9b095'],
    stock: 11,
    badge: 'hot',
  },
  {
    id: 8,
    category: 'Comfort',
    name: 'Woodline 060',
    dims: '1220×240×10 mm',
    thickness: '10 mm',
    price: 148000,
    image: comfortFour,
    density: 'HDF / 860 kg/m3',
    rating: 'AC5 / 33 klass',
    summary: "Sotuv uchun ishonchli, ko'p interyer bilan mos tushadigan tijoriy model.",
    tags: ['Waterproof', 'Heat-resistant'],
    colors: ['#7a6558', '#bba89a'],
    stock: 27,
    badge: 'sale',
  },
  {
    id: 9,
    category: 'Comfort',
    name: 'Graph Oak 164',
    dims: '1220×240×10 mm',
    thickness: '10 mm',
    price: 149000,
    image: comfortFive,
    density: 'HDF / 860 kg/m3',
    rating: 'AC5 / 33 klass',
    summary: "To'qroq va boy fakturali yechim, premium kabinet va ofislar uchun mos.",
    tags: ['Sync Surface', 'Luxury'],
    colors: ['#927865', '#d7c0ad'],
    stock: 17,
    badge: 'new',
  },
  {
    id: 10,
    category: 'Grand',
    name: 'Prime Line 285',
    dims: '1220×400×12 mm',
    thickness: '12 mm',
    price: 168000,
    image: grandOne,
    density: 'Green Core / 860 kg/m3',
    rating: 'AC5 / 33 klass',
    summary: 'Keng format va green core bilan flagship segment uchun maxsus yechim.',
    tags: ['Green Core', 'Waterproof'],
    colors: ['#92734f', '#c4a179'],
    stock: 20,
    badge: 'eco',
  },
  {
    id: 11,
    category: 'Grand',
    name: 'Urban Oak 2811',
    dims: '1220×400×12 mm',
    thickness: '12 mm',
    price: 171000,
    image: grandTwo,
    density: 'Green Core / 860 kg/m3',
    rating: 'AC5 / 33 klass',
    summary: "Keng xonalarda kuchli premium effekt beradigan urban uslubidagi kolleksiya.",
    tags: ['Wide Format', 'EIR Surface'],
    colors: ['#7f6653', '#b89f8b'],
    stock: 13,
    badge: 'hot',
  },
  {
    id: 12,
    category: 'Grand',
    name: 'Grand Beige 281',
    dims: '1220×400×12 mm',
    thickness: '12 mm',
    price: 172000,
    image: grandThree,
    density: 'Green Core / 860 kg/m3',
    rating: 'AC5 / 33 klass',
    summary: "Yirik formatdagi yorug' premium model, mehmonxona va villa loyihalari uchun ideal.",
    tags: ['Heat-resistant', 'Luxury'],
    colors: ['#b39475', '#d7b89a'],
    stock: 12,
    badge: 'sale',
  },
  {
    id: 13,
    category: 'Grand',
    name: 'Chevron Luxe 1268',
    dims: '1220×240×12 mm',
    thickness: '12 mm',
    price: 175000,
    image: grandFour,
    density: 'Green Core / 860 kg/m3',
    rating: 'AC5 / 33 klass',
    summary: "Naqshli yuqori segment modeli, hashamatli interyerlar uchun o'tkir ko'rinish beradi.",
    tags: ['French Pattern', 'Premium'],
    colors: ['#8b6c4e', '#cab093'],
    stock: 9,
    badge: 'new',
  },
  {
    id: 14,
    category: 'Grand',
    name: 'Heritage 2810',
    dims: '1220×400×12 mm',
    thickness: '12 mm',
    price: 176000,
    image: grandFive,
    density: 'Green Core / 860 kg/m3',
    rating: 'AC5 / 33 klass',
    summary: "Eng kuchli va premium taqdimot uchun mo'ljallangan flagship kolleksiya.",
    tags: ['Green Core', 'Flagship'],
    colors: ['#6c553e', '#a78968'],
    stock: 16,
    badge: 'eco',
  },
]

function AdminPage() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth()
  const navigate = useNavigate()
  
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('laminor_products')
    return saved ? JSON.parse(saved) : initialProducts
  })
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [toast, setToast] = useState('')
  const [deleteConfirm, setDeleteConfirm] = useState(null)

  const [formData, setFormData] = useState({
    name: '',
    category: 'Classic',
    dims: '',
    thickness: '8 mm',
    price: '',
    density: '',
    rating: 'AC5 / 33 klass',
    summary: '',
    tags: [],
    stock: '',
    badge: 'new',
  })

  useEffect(() => {
    // Check if user is admin
    if (isAuthenticated && !isAdmin()) {
      navigate('/profile')
    } else if (!isAuthenticated) {
      navigate('/profile')
    }
  }, [isAuthenticated, isAdmin, navigate])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(''), 3000)
    return () => clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    localStorage.setItem('laminor_products', JSON.stringify(products))
  }, [products])

  const pushToast = (message) => setToast(message)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleTagChange = (tag) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.includes(tag)
        ? prev.tags.filter((t) => t !== tag)
        : [...prev.tags, tag],
    }))
  }

  const resetForm = () => {
    setFormData({
      name: '',
      category: 'Classic',
      dims: '',
      thickness: '8 mm',
      price: '',
      density: '',
      rating: 'AC5 / 33 klass',
      summary: '',
      tags: [],
      stock: '',
      badge: 'new',
    })
    setShowAddForm(false)
    setEditingProduct(null)
  }

  const handleAddProduct = (e) => {
    e.preventDefault()
    
    if (!formData.name || !formData.price || !formData.stock) {
      pushToast('Nomi, narxi va ombor miqdorini kiriting')
      return
    }

    const newProduct = {
      id: Math.max(...products.map((p) => p.id), 0) + 1,
      ...formData,
      price: Number(formData.price),
      stock: Number(formData.stock),
      image: classicOne, // Default image
      colors: ['#d8c3a7'],
    }

    setProducts([...products, newProduct])
    pushToast('Mahsulot muvaffaqiyatli qo\'shildi!')
    resetForm()
  }

  const handleEditProduct = (product) => {
    setEditingProduct(product)
    setFormData({
      name: product.name,
      category: product.category,
      dims: product.dims,
      thickness: product.thickness,
      price: String(product.price),
      density: product.density,
      rating: product.rating,
      summary: product.summary,
      tags: product.tags,
      stock: String(product.stock),
      badge: product.badge,
    })
    setShowAddForm(true)
  }

  const handleUpdateProduct = (e) => {
    e.preventDefault()
    
    if (!formData.name || !formData.price || !formData.stock) {
      pushToast('Nomi, narxi va ombor miqdorini kiriting')
      return
    }

    setProducts(products.map((p) => 
      p.id === editingProduct.id
        ? { 
            ...p, 
            ...formData, 
            price: Number(formData.price), 
            stock: Number(formData.stock) 
          }
        : p
    ))
    pushToast('Mahsulot muvaffaqiyatli yangilandi!')
    resetForm()
  }

  const handleDeleteProduct = (productId) => {
    setDeleteConfirm(productId)
  }

  const confirmDelete = () => {
    if (deleteConfirm) {
      setProducts(products.filter((p) => p.id !== deleteConfirm))
      pushToast('Mahsulot o\'chirildi!')
      setDeleteConfirm(null)
    }
  }

  const cancelDelete = () => {
    setDeleteConfirm(null)
  }

  if (!isAuthenticated || !isAdmin()) {
    return null
  }

  return (
    <section className="admin-page">
      <div className="admin-container">
        <div className="admin-header">
          <div>
            <span className="section-pill dark">Admin Panel</span>
            <h1 className="admin-title">Mahsulotlarni boshqarish</h1>
            <p className="admin-subtitle">
              Mahsulotlarni qo'shish, tahrirlash va o'chirish
            </p>
          </div>
          <div className="admin-header-actions">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="see-all-btn"
            >
              Dashboard
            </button>
            <button
              type="button"
              onClick={() => {
                logout()
                navigate('/')
              }}
              className="profile-logout-btn"
            >
              Chiqish
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="admin-stats">
          <div className="admin-stat-card">
            <span>Jami mahsulotlar</span>
            <strong>{products.length}</strong>
          </div>
          <div className="admin-stat-card">
            <span>Classic</span>
            <strong>{products.filter((p) => p.category === 'Classic').length}</strong>
          </div>
          <div className="admin-stat-card">
            <span>Comfort</span>
            <strong>{products.filter((p) => p.category === 'Comfort').length}</strong>
          </div>
          <div className="admin-stat-card">
            <span>Grand</span>
            <strong>{products.filter((p) => p.category === 'Grand').length}</strong>
          </div>
        </div>

        {/* Add Product Button */}
        <div className="admin-actions">
          <button
            type="button"
            onClick={() => {
              resetForm()
              setShowAddForm(!showAddForm)
            }}
            className="btn-blue"
          >
            {showAddForm ? 'Bekor qilish' : '+ Yangi mahsulot qo\'shish'}
          </button>
        </div>

        {/* Add/Edit Form */}
        {showAddForm && (
          <div className="admin-form-card">
            <h2 className="admin-form-title">
              {editingProduct ? 'Mahsulotni tahrirlash' : 'Yangi mahsulot qo\'shish'}
            </h2>
            <form onSubmit={editingProduct ? handleUpdateProduct : handleAddProduct} className="admin-form">
              <div className="admin-form-grid">
                <div className="form-group">
                  <label className="form-label">Nomi *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Natural Oak 161"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Kategoriya</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="form-input"
                  >
                    <option value="Classic">Classic</option>
                    <option value="Comfort">Comfort</option>
                    <option value="Grand">Grand</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">O'lchamlari</label>
                  <input
                    type="text"
                    name="dims"
                    value={formData.dims}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="1220×240×8 mm"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Qalinligi</label>
                  <select
                    name="thickness"
                    value={formData.thickness}
                    onChange={handleInputChange}
                    className="form-input"
                  >
                    <option value="8 mm">8 mm</option>
                    <option value="10 mm">10 mm</option>
                    <option value="12 mm">12 mm</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Narxi (so'm) *</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="118000"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Omborda *</label>
                  <input
                    type="number"
                    name="stock"
                    value={formData.stock}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="26"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Zichlik</label>
                  <input
                    type="text"
                    name="density"
                    value={formData.density}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="HDF / 860 kg/m3"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Reyting</label>
                  <input
                    type="text"
                    name="rating"
                    value={formData.rating}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="AC5 / 33 klass"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Badge</label>
                  <select
                    name="badge"
                    value={formData.badge}
                    onChange={handleInputChange}
                    className="form-input"
                  >
                    <option value="">Yo'q</option>
                    <option value="new">New</option>
                    <option value="hot">Hot</option>
                    <option value="sale">Sale</option>
                    <option value="eco">Eco</option>
                  </select>
                </div>

                <div className="form-group full-width">
                  <label className="form-label">Qisqacha tavsif</label>
                  <textarea
                    name="summary"
                    value={formData.summary}
                    onChange={handleInputChange}
                    className="form-input"
                    rows="3"
                    placeholder="Mahsulot haqida qisqacha ma'lumot..."
                  />
                </div>

                <div className="form-group full-width">
                  <label className="form-label">Teglar</label>
                  <div className="tag-options">
                    {['Waterproof', 'Heat-resistant', 'EIR Surface', 'U-Groove', 'Durable', 'Wax Coating', 'Easy Care', 'Premium Touch', 'Designer', 'Green Core', 'Wide Format', 'Luxury', 'Sync Surface', 'French Pattern', 'Premium', 'Flagship'].map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => handleTagChange(tag)}
                        className={`tag-btn ${formData.tags.includes(tag) ? 'active' : ''}`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="admin-form-actions">
                <button type="submit" className="btn-blue">
                  {editingProduct ? 'Saqlash' : 'Qo\'shish'}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="see-all-btn"
                >
                  Bekor qilish
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Products List */}
        <div className="admin-products">
          <h2 className="admin-section-title">Barcha mahsulotlar</h2>
          <div className="admin-products-table">
            <div className="admin-table-header">
              <span>Mahsulot</span>
              <span>Kategoriya</span>
              <span>Narx</span>
              <span>Ombor</span>
              <span>Badge</span>
              <span>Amallar</span>
            </div>
            {products.map((product) => (
              <div key={product.id} className="admin-table-row">
                <div className="admin-product-info">
                  <img src={product.image} alt={product.name} className="admin-product-thumb" />
                  <span className="admin-product-name">{product.name}</span>
                </div>
                <span className="admin-table-cell">{product.category}</span>
                <span className="admin-table-cell">{formatPrice(product.price)}</span>
                <span className={`admin-table-cell ${product.stock <= 10 ? 'low-stock' : ''}`}>
                  {product.stock} ta
                </span>
                <span className="admin-table-cell">
                  {product.badge && (
                    <span className={`badge badge-${product.badge}`}>
                      {product.badge.toUpperCase()}
                    </span>
                  )}
                </span>
                <div className="admin-table-actions">
                  <button
                    type="button"
                    onClick={() => handleEditProduct(product)}
                    className="admin-edit-btn"
                    title="Tahrirlash"
                  >
                    ✏️
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteProduct(product.id)}
                    className="admin-delete-btn"
                    title="O'chirish"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Delete Confirmation Modal */}
        {deleteConfirm && (
          <div className="modal-overlay" onClick={cancelDelete}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <h3 className="modal-title">Mahsulotni o'chirish</h3>
              <p className="modal-text">
                Haqiqatan ham bu mahsulotni o'chirmoqchimisiz? Bu amalni qaytarib bo'lmaydi.
              </p>
              <div className="modal-actions">
                <button type="button" onClick={confirmDelete} className="btn-blue">
                  Ha, o'chirish
                </button>
                <button type="button" onClick={cancelDelete} className="see-all-btn">
                  Yo'q, qoldirish
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Toast */}
        <div className={`toast ${toast ? 'show' : ''}`}>{toast}</div>
      </div>
    </section>
  )
}

export default AdminPage