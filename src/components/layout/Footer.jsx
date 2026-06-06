


import { useLanguage } from '../../context/LanguageContext'

function Footer() {
  const { language } = useLanguage()

  return (
    <footer className="site-footer">
      <span>© 2026 Laminor.uz</span>
      <span>
        {language === 'uz' ? 'Mustahkam va suv o\'tkazmaydigan' : 'Прочное и водонепроницаемое'}
      </span>
    </footer>
  )
}

export default Footer





