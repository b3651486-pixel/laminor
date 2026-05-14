import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function ProfilePage() {
  const { user, isAuthenticated, login, logout, register, updateProfile, changePassword, isAdmin } = useAuth()
  const navigate = useNavigate()
  
  const [mode, setMode] = useState('login') // 'login', 'register', 'profile', 'change-password'
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    phone: '',
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })

  // If user is already logged in, show profile by default
  useState(() => {
    if (isAuthenticated && user) {
      setMode('profile')
      setFormData({
        name: user.name || '',
        phone: user.phone || '',
        email: user.email || '',
        password: '',
      })
    }
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setError('')
  }

  const handlePasswordChange = (e) => {
    const { name, value } = e.target
    setPasswordData((prev) => ({ ...prev, [name]: value }))
    setError('')
  }

  const handleLogin = (e) => {
    e.preventDefault()
    if (!formData.email || !formData.password) {
      setError('Email va parolni kiriting')
      return
    }

    const result = login(formData.email, formData.password)
    if (result.success) {
      setSuccess('Tizimga muvaffaqiyatli kirdingiz!')
      setMode('profile')
      // Redirect admin to dashboard
      if (isAdmin()) {
        navigate('/dashboard')
      }
    } else {
      setError(result.error)
    }
  }

  const handleRegister = (e) => {
    e.preventDefault()
    if (!formData.email || !formData.password || !formData.name) {
      setError('Barcha maydonlarni to\'ldiring')
      return
    }

    if (formData.password.length < 6) {
      setError('Parol kamida 6 ta belgidan iborat bo\'lishi kerak')
      return
    }

    const result = register({
      email: formData.email,
      password: formData.password,
      name: formData.name,
      phone: formData.phone || '',
    })

    if (result.success) {
      setSuccess('Ro\'yxatdan muvaffaqiyatli o\'tdingiz!')
      setMode('profile')
    } else {
      setError(result.error)
    }
  }

  const handleUpdateProfile = (e) => {
    e.preventDefault()
    if (!formData.name || !formData.phone) {
      setError('Ism va telefon raqamni kiriting')
      return
    }

    const result = updateProfile({
      name: formData.name,
      phone: formData.phone,
    })

    if (result.success) {
      setSuccess('Profil muvaffaqiyatli yangilandi!')
    } else {
      setError(result.error)
    }
  }

  const handlePasswordSubmit = (e) => {
    e.preventDefault()
    if (!passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword) {
      setError('Barcha parol maydonlarni to\'ldiring')
      return
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setError('Yangi parollar mos kelmadi')
      return
    }

    if (passwordData.newPassword.length < 6) {
      setError('Yangi parol kamida 6 ta belgidan iborat bo\'lishi kerak')
      return
    }

    const result = changePassword(passwordData.currentPassword, passwordData.newPassword)
    if (result.success) {
      setSuccess('Parol muvaffaqiyatli o\'zgartirildi!')
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' })
    } else {
      setError(result.error)
    }
  }

  const handleLogout = () => {
    logout()
    setMode('login')
    setFormData({ email: '', password: '', name: '', phone: '' })
    navigate('/')
  }

  // If loading, show loading state
  if (mode === 'loading') {
    return (
      <section className="profile-page">
        <div className="profile-container">
          <div className="loading">Yuklanmoqda...</div>
        </div>
      </section>
    )
  }

  // Login form
  if (mode === 'login') {
    return (
      <section className="profile-page">
        <div className="profile-container">
          <div className="profile-card">
            <div className="profile-card-header">
              <h1 className="profile-title">Kirish</h1>
              <p className="profile-subtitle">Hisobingizga kiring</p>
            </div>

            {error && <div className="profile-error">{error}</div>}
            {success && <div className="profile-success">{success}</div>}

            <form onSubmit={handleLogin} className="profile-form">
              <div className="form-group">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="email@example.com"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Parol</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="••••••••"
                />
              </div>

              <button type="submit" className="btn-blue profile-submit">
                Kirish
              </button>
            </form>

            <div className="profile-footer">
              <p>
                Hisobingiz yo'qmi?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('register')
                    setError('')
                    setSuccess('')
                  }}
                  className="profile-link"
                >
                  Ro'yxatdan o'tish
                </button>
              </p>
            </div>

            <div className="profile-demo-credentials">
              <p className="demo-title">Demo hisoblar:</p>
              <p className="demo-text">Admin: admin@laminor.uz / admin123</p>
              <p className="demo-text">Mijoz: client@laminor.uz / client123</p>
            </div>
          </div>
        </div>
      </section>
    )
  }

  // Register form
  if (mode === 'register') {
    return (
      <section className="profile-page">
        <div className="profile-container">
          <div className="profile-card">
            <div className="profile-card-header">
              <h1 className="profile-title">Ro'yxatdan o'tish</h1>
              <p className="profile-subtitle">Yangi hisob yaratish</p>
            </div>

            {error && <div className="profile-error">{error}</div>}
            {success && <div className="profile-success">{success}</div>}

            <form onSubmit={handleRegister} className="profile-form">
              <div className="form-group">
                <label className="form-label">Ism</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="Ismingizni kiriting"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="email@example.com"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Telefon raqam</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="+998 90 123 45 67"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Parol</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="Kamida 6 ta belgi"
                />
              </div>

              <button type="submit" className="btn-blue profile-submit">
                Ro'yxatdan o'tish
              </button>
            </form>

            <div className="profile-footer">
              <p>
                Hisobingiz bormi?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('login')
                    setError('')
                    setSuccess('')
                  }}
                  className="profile-link"
                >
                  Kirish
                </button>
              </p>
            </div>
          </div>
        </div>
      </section>
    )
  }

  // Profile view
  if (mode === 'profile') {
    return (
      <section className="profile-page">
        <div className="profile-container">
          <div className="profile-card">
            <div className="profile-card-header">
              <div className="profile-avatar">
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <h1 className="profile-title">{user?.name || 'Foydalanuvchi'}</h1>
              <span className={`profile-role ${user?.role}`}>
                {user?.role === 'admin' ? 'Admin' : 'Mijoz'}
              </span>
            </div>

            {error && <div className="profile-error">{error}</div>}
            {success && <div className="profile-success">{success}</div>}

            {/* Profile Info */}
            <div className="profile-info-section">
              <h2 className="profile-section-title">Shaxsiy ma'lumotlar</h2>
              <form onSubmit={handleUpdateProfile} className="profile-form">
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    disabled
                    className="form-input disabled"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Ism</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Telefon raqam</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="form-input"
                  />
                </div>

                <button type="submit" className="btn-blue profile-submit">
                  Saqlash
                </button>
              </form>
            </div>

            {/* Change Password */}
            <div className="profile-info-section">
              <h2 className="profile-section-title">Parolni o'zgartirish</h2>
              <form onSubmit={handlePasswordSubmit} className="profile-form">
                <div className="form-group">
                  <label className="form-label">Joriy parol</label>
                  <input
                    type="password"
                    name="currentPassword"
                    value={passwordData.currentPassword}
                    onChange={handlePasswordChange}
                    className="form-input"
                    placeholder="••••••••"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Yangi parol</label>
                  <input
                    type="password"
                    name="newPassword"
                    value={passwordData.newPassword}
                    onChange={handlePasswordChange}
                    className="form-input"
                    placeholder="Kamida 6 ta belgi"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Yangi parolni tasdiqlang</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={passwordData.confirmPassword}
                    onChange={handlePasswordChange}
                    className="form-input"
                    placeholder="••••••••"
                  />
                </div>

                <button type="submit" className="btn-blue profile-submit">
                  Parolni o'zgartirish
                </button>
              </form>
            </div>

            {/* Admin Panel Link */}
            {user?.role === 'admin' && (
              <div className="profile-admin-section">
                <h2 className="profile-section-title">Admin Panel</h2>
                <div className="profile-admin-actions">
                  <button
                    type="button"
                    onClick={() => navigate('/admin')}
                    className="btn-blue"
                  >
                    Mahsulotlarni boshqarish
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/dashboard')}
                    className="see-all-btn"
                  >
                    Dashboard
                  </button>
                </div>
              </div>
            )}

            {/* Back to Home */}
            <div className="profile-home-section">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="profile-home-btn"
              >
                Bosh sahifaga qaytish
              </button>
            </div>

            {/* Logout */}
            <div className="profile-logout-section">
              <button type="button" onClick={handleLogout} className="profile-logout-btn">
                Chiqish
              </button>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return null
}

export default ProfilePage