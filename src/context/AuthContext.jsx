import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

// Default users for demo
const DEFAULT_USERS = [
  {
    id: 1,
    email: 'admin@laminor.uz',
    password: 'admin123',
    name: 'Admin',
    role: 'admin',
    phone: '+998 90 123 45 67',
    avatar: null,
  },
  {
    id: 2,
    email: 'client@laminor.uz',
    password: 'client123',
    name: 'Mijoz',
    role: 'client',
    phone: '+998 91 234 56 78',
    avatar: null,
  },
]

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('laminor_user')
    if (!savedUser) return null

    try {
      return JSON.parse(savedUser)
    } catch (error) {
      console.error('Failed to parse saved user:', error)
      return null
    }
  })
  const [loading] = useState(false)
  const [users, setUsers] = useState(DEFAULT_USERS)

  const login = (email, password) => {
    const foundUser = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password,
    )
    if (foundUser) {
      const userWithoutPassword = Object.fromEntries(
        Object.entries(foundUser).filter(([key]) => key !== 'password'),
      )
      setUser(userWithoutPassword)
      localStorage.setItem('laminor_user', JSON.stringify(userWithoutPassword))
      return { success: true, user: userWithoutPassword }
    }
    return { success: false, error: 'Email yoki parol noto\'g\'ri' }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('laminor_user')
  }

  const register = (userData) => {
    const exists = users.find((u) => u.email.toLowerCase() === userData.email.toLowerCase())
    if (exists) {
      return { success: false, error: 'Bu email allaqachon ro\'yxatdan o\'tgan' }
    }

    const newUser = {
      id: users.length + 1,
      ...userData,
      role: 'client',
      avatar: null,
    }

    setUsers([...users, newUser])

    const userWithoutPassword = Object.fromEntries(
      Object.entries(newUser).filter(([key]) => key !== 'password'),
    )
    setUser(userWithoutPassword)
    localStorage.setItem('laminor_user', JSON.stringify(userWithoutPassword))

    return { success: true, user: userWithoutPassword }
  }

  const updateProfile = (updates) => {
    if (!user) return { success: false, error: 'Foydalanuvchi tizimga kirmagan' }

    const updatedUser = { ...user, ...updates }
    setUser(updatedUser)
    localStorage.setItem('laminor_user', JSON.stringify(updatedUser))

    // Also update in users array
    setUsers(users.map((u) => (u.id === user.id ? { ...u, ...updates } : u)))

    return { success: true, user: updatedUser }
  }

  const changePassword = (currentPassword, newPassword) => {
    if (!user) return { success: false, error: 'Foydalanuvchi tizimga kirmagan' }

    const userIndex = users.findIndex((u) => u.id === user.id)
    if (userIndex === -1) return { success: false, error: 'Foydalanuvchi topilmadi' }

    if (users[userIndex].password !== currentPassword) {
      return { success: false, error: 'Joriy parol noto\'g\'ri' }
    }

    const updatedUsers = [...users]
    updatedUsers[userIndex].password = newPassword
    setUsers(updatedUsers)

    return { success: true }
  }

  const isAdmin = () => {
    return user?.role === 'admin'
  }

  const isClient = () => {
    return user?.role === 'client'
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        login,
        logout,
        register,
        updateProfile,
        changePassword,
        isAdmin,
        isClient,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
