import { useEffect, useState } from 'react'
import { laminateTechnologies, brandAssets, products } from '../data/siteData'
import { useLanguage } from '../context/LanguageContext'
import { t } from '../data/translations'

function LaminateTechnologiesPage() {
  const { language } = useLanguage()
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  
  // Carousel images - technology showcase carousel
  const carouselImages = [
    products[10].image, // Grand collection
    products[11].image,
    products[13].image,
  ]

  useEffect(() => {
    if (carouselImages.length === 0) return
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % carouselImages.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [carouselImages.length])

  return (
    <section className="laminat-technologies-page">
      {/* Hero Section */}
      <div className="hero-section relative">
        {/* Carousel Background */}
        <div className="hero-carousel-bg">
          {carouselImages.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`Laminat technology ${index + 1}`}
              className="hero-carousel-image"
              style={{
                opacity: index === currentImageIndex ? 0.8 : 0,
                transition: 'opacity 1.5s ease-in-out',
              }}
              fetchPriority={index === 0 ? 'high' : 'low'}
            />
          ))}
          <div className="hero-overlay" />
        </div>

        {/* Content - Text Layer */}
        <div className="hero-pattern" />
        <div className="hero-copy px-4 py-16 md:px-10 md:py-24">
          <div className="relative z-10 max-w-4xl">
            <div className="section-pill dark mb-6">
              {language === 'uz' ? 'Laminat Texnologiyalari' : 'Технологии ламината'}
            </div>
            <h1 className="hero-title">
              {language === 'uz'
                ? 'Ламинат сифатини аниқлаган технологиялар'
                : 'Технологии, определяющие качество ламината'}
            </h1>
            <p className="hero-description">
              {language === 'uz'
                ? 'Biz faqat eng zamonaviy va ishonchli texnologiyalarni ishlatamiz. Har bir texnologiya mahsulotning chidamliligi, ko\'rinishi va funksionalligi uchun muhimdir.'
                : 'Мы используем только самые современные и надежные технологии. Каждая технология важна для долговечности, внешнего вида и функциональности продукта.'}
            </p>
          </div>
        </div>
      </div>

      {/* Technologies Section */}
      <div className="px-4 md:px-10 pb-24">
        {laminateTechnologies.map((tech, index) => (
          <div key={tech.id} className="technology-block mb-16 md:mb-24">
            {/* Title and Description */}
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[var(--color-text)]">
                {language === 'uz' ? tech.titleUz : tech.titleRu}
              </h2>
              <p className="text-lg text-[var(--color-text-2)] mb-8 max-w-2xl">
                {language === 'uz' ? tech.descriptionUz : tech.descriptionRu}
              </p>
            </div>

            {/* Benefits Grid */}
            {tech.benefits && tech.benefits.length > 0 && (
              <div className="mb-12">
                <h3 className="text-xl font-semibold mb-6 text-[var(--color-text)]">
                  {language === 'uz' ? 'Асосий афзаллари' : 'Основные преимущества'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {tech.benefits.map((benefit, idx) => (
                    <div key={idx} className="benefit-card border border-[var(--color-border)] rounded-lg p-6 hover:shadow-lg transition-shadow bg-white/50">
                      <h4 className="text-lg font-semibold mb-3 text-[var(--color-text)]">
                        {language === 'uz' ? benefit.titleUz : benefit.titleRu}
                      </h4>
                      <p className="text-[var(--color-text-2)]">
                        {language === 'uz' ? benefit.descriptionUz : benefit.descriptionRu}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* AC Classes Table */}
            {tech.acClasses && tech.acClasses.length > 0 && (
              <div className="mb-12">
                <h3 className="text-xl font-semibold mb-6 text-[var(--color-text)]">
                  {language === 'uz' ? 'AC Klassifikatsiyasi' : 'Классификация AC'}
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-sm md:text-base bg-white/50">
                    <thead>
                      <tr className="bg-[var(--color-bg)] border-b-2 border-[var(--color-border)]">
                        <th className="border-r border-[var(--color-border)] p-3 text-left font-semibold text-[var(--color-text)]">
                          {language === 'uz' ? 'Klass' : 'Класс'}
                        </th>
                        <th className="border-r border-[var(--color-border)] p-3 text-left font-semibold text-[var(--color-text)]">
                          {language === 'uz' ? 'Belgilanish' : 'Обозначение'}
                        </th>
                        <th className="border-r border-[var(--color-border)] p-3 text-left font-semibold text-[var(--color-text)]">
                          {language === 'uz' ? 'Abraziv chidamliligi' : 'Истираемость'}
                        </th>
                        <th className="border-r border-[var(--color-border)] p-3 text-left font-semibold text-[var(--color-text)]">
                          {language === 'uz' ? 'Xonada muddati' : 'Срок в квартире'}
                        </th>
                        <th className="border-[var(--color-border)] p-3 text-left font-semibold text-[var(--color-text)]">
                          {language === 'uz' ? 'Ofisda muddati' : 'Срок в офисе'}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {tech.acClasses.map((ac, idx) => (
                        <tr key={idx} className="hover:bg-[var(--color-blue-light)] border-b border-[var(--color-border)]">
                          <td className="border-r border-[var(--color-border)] p-3 font-semibold text-[var(--color-text)]">{ac.class}</td>
                          <td className="border-r border-[var(--color-border)] p-3 text-[var(--color-text-2)]">{ac.designation}</td>
                          <td className="border-r border-[var(--color-border)] p-3 text-[var(--color-text-2)]">{ac.wearResistance}</td>
                          <td className="border-r border-[var(--color-border)] p-3 text-[var(--color-text-2)]">{ac.apartmentLife}</td>
                          <td className="border-[var(--color-border)] p-3 text-[var(--color-text-2)]">{ac.officeLife}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Density Info */}
            {tech.densityRanges && tech.densityRanges.length > 0 && (
              <div className="mb-12">
                <h3 className="text-xl font-semibold mb-6 text-[var(--color-text)]">
                  {language === 'uz' ? 'Plottlik Diapazone' : 'Диапазон плотности'}
                </h3>
                <div className="bg-[var(--color-blue-light)] rounded-lg p-6 mb-6 border border-[var(--color-border)]">
                  <p className="text-lg text-[var(--color-text)]">
                    <span className="font-semibold">
                      {language === 'uz' ? 'Optimal plottlik:' : 'Оптимальная плотность:'} 
                    </span>
                    {' '}
                    {tech.densityRanges[0].minDensity} - {tech.densityRanges[0].maxDensity} {tech.densityRanges[0].unit}
                  </p>
                </div>
              </div>
            )}

            {/* Divider */}
            {index < laminateTechnologies.length - 1 && (
              <div className="border-t border-[var(--color-border)] pt-12 md:pt-16"></div>
            )}
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <section className="px-4 pb-24 md:px-10">
        <div className="cta-banner">
          <div className="cta-copy">
            <h2 className="cta-title">
              {language === 'uz'
                ? 'Hozir bizning katalogumuza qarang'
                : 'Посмотрите наш каталог сейчас'}
            </h2>
            <p className="cta-subtitle">
              {language === 'uz'
                ? 'Eng yuqori sifatli ламинат'
                : 'Ламинат высочайшего качества'}
            </p>
          </div>
          <div className="cta-actions">
            <a href="/catalog" className="btn-white">
              {language === 'uz' ? 'Katalogu ochish' : 'Открыть каталог'}
            </a>
          </div>
        </div>
      </section>
    </section>
  )
}

export default LaminateTechnologiesPage
