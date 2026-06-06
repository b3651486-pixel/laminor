/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from 'react'

const LanguageContext = createContext()

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => localStorage.getItem('laminor_language') || 'en')

  useEffect(() => {
    localStorage.setItem('laminor_language', language)
  }, [language])

  const toggleLanguage = () => {
    setLanguage((prev) => {
      if (prev === 'en') return 'ru'
      if (prev === 'ru') return 'uz'
      return 'en'
    })
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}
