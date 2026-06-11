import { useEffect, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { t } from '../data/translations'
import { products } from '../data/siteData'

function AboutLaminatePage() {
  const { language } = useLanguage()
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  
  // Carousel images
  const carouselImages = [
    products[0].image,
    products[5].image,
    products[10].image,
  ]

  useEffect(() => {
    if (carouselImages.length === 0) return
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % carouselImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [carouselImages.length])

  const sections = [
    {
      id: 'green-core',
      title: t('laminate_greencore_title', language),
      description: t('laminate_greencore_desc', language),
      benefits: [
        {
          heading: t('laminate_greencore_benefit1_heading', language),
          text: t('laminate_greencore_benefit1_text', language),
        },
        {
          heading: t('laminate_greencore_benefit2_heading', language),
          text: t('laminate_greencore_benefit2_text', language),
        },
        {
          heading: t('laminate_greencore_benefit3_heading', language),
          text: t('laminate_greencore_benefit3_text', language),
        },
      ],
    },
    {
      id: 'overlay',
      title: t('laminate_overlay_title', language),
      description: t('laminate_overlay_desc', language),
      benefits: null,
      classes: [
        {
          name: 'AC3 - 31',
          wear: t('laminate_ac3_wear', language),
          apartment: t('laminate_ac3_apartment', language),
          office: t('laminate_ac3_office', language),
        },
        {
          name: 'AC4 - 32',
          wear: t('laminate_ac4_wear', language),
          apartment: t('laminate_ac4_apartment', language),
          office: t('laminate_ac4_office', language),
        },
        {
          name: 'AC5 - 33',
          wear: t('laminate_ac5_wear', language),
          apartment: t('laminate_ac5_apartment', language),
          office: t('laminate_ac5_office', language),
        },
      ],
      conclusion: t('laminate_overlay_conclusion', language),
    },
    {
      id: 'eir',
      title: t('laminate_eir_title', language),
      description: t('laminate_eir_desc', language),
      benefits: [
        {
          heading: t('laminate_eir_benefit1_heading', language),
          text: t('laminate_eir_benefit1_text', language),
        },
        {
          heading: t('laminate_eir_benefit2_heading', language),
          text: t('laminate_eir_benefit2_text', language),
        },
        {
          heading: t('laminate_eir_benefit3_heading', language),
          text: t('laminate_eir_benefit3_text', language),
        },
        {
          heading: t('laminate_eir_benefit4_heading', language),
          text: t('laminate_eir_benefit4_text', language),
        },
        {
          heading: t('laminate_eir_benefit5_heading', language),
          text: t('laminate_eir_benefit5_text', language),
        },
      ],
    },
    {
      id: 'uniclic',
      title: t('laminate_uniclic_title', language),
      description: t('laminate_uniclic_desc', language),
    },
    {
      id: 'hdf',
      title: t('laminate_hdf_title', language),
      description: t('laminate_hdf_desc', language),
      benefits: [
        {
          heading: t('laminate_hdf_benefit1_heading', language),
          text: t('laminate_hdf_benefit1_text', language),
        },
        {
          heading: t('laminate_hdf_benefit2_heading', language),
          text: t('laminate_hdf_benefit2_text', language),
        },
        {
          heading: t('laminate_hdf_benefit3_heading', language),
          text: t('laminate_hdf_benefit3_text', language),
        },
      ],
    },
  ]

  return (
    <section className="laminate-info-page">
      {/* Hero Section */}
      <div className="hero-section relative">
        {/* Carousel Background */}
        <div className="hero-carousel-bg">
          {carouselImages.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`Laminate ${index + 1}`}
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
        <div className="hero-copy px-4 py-16 md:px-10 md:py-32">
          <div className="relative z-10 max-w-4xl">
            <div className="section-pill dark mb-6">{t('laminate_pill', language)}</div>
            <h1 className="hero-title">{t('laminate_main_title', language)}</h1>
            <p className="hero-description">{t('laminate_main_subtitle', language)}</p>
          </div>
        </div>
      </div>

      {/* Content Sections */}
      <div className="px-4 md:px-10 py-24 bg-[var(--color-bg)]">
        <div className="max-w-6xl mx-auto">
        {sections.map((section) => (
          <div key={section.id} className="mb-16 md:mb-24">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[var(--color-text)]">{section.title}</h2>
            <p className="text-lg text-[var(--color-text-2)] mb-8 max-w-3xl">{section.description}</p>

            {/* Benefits */}
            {section.benefits && (
              <div className="mb-12">
                <h3 className="text-xl font-semibold mb-6 text-[var(--color-text)]">{t('laminate_benefits_title', language)}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {section.benefits.map((benefit, idx) => (
                    <div key={idx} className="border border-[var(--color-border)] rounded-lg p-6 bg-white/50">
                      <h4 className="text-lg font-semibold mb-3 text-[var(--color-text)]">{benefit.heading}</h4>
                      <p className="text-[var(--color-text-2)]">{benefit.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* AC Classes Table */}
            {section.classes && (
              <div className="mb-12">
                <h3 className="text-xl font-semibold mb-6 text-[var(--color-text)]">{t('laminate_classes_title', language)}</h3>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-sm md:text-base bg-white/50">
                    <thead>
                      <tr className="bg-[var(--color-bg)] border-b-2 border-[var(--color-border)]">
                        <th className="border-r border-[var(--color-border)] p-3 text-left font-semibold text-[var(--color-text)]">{t('laminate_class_column', language)}</th>
                        <th className="border-r border-[var(--color-border)] p-3 text-left font-semibold text-[var(--color-text)]">{t('laminate_wear_column', language)}</th>
                        <th className="border-r border-[var(--color-border)] p-3 text-left font-semibold text-[var(--color-text)]">{t('laminate_apartment_column', language)}</th>
                        <th className="border-[var(--color-border)] p-3 text-left font-semibold text-[var(--color-text)]">{t('laminate_office_column', language)}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {section.classes.map((cls, idx) => (
                        <tr key={idx} className="hover:bg-[var(--color-blue-light)] border-b border-[var(--color-border)]">
                          <td className="border-r border-[var(--color-border)] p-3 font-semibold text-[var(--color-text)]">{cls.name}</td>
                          <td className="border-r border-[var(--color-border)] p-3 text-[var(--color-text-2)]">{cls.wear}</td>
                          <td className="border-r border-[var(--color-border)] p-3 text-[var(--color-text-2)]">{cls.apartment}</td>
                          <td className="border-[var(--color-border)] p-3 text-[var(--color-text-2)]">{cls.office}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {section.conclusion && (
                  <p className="mt-4 text-[var(--color-text-2)]">{section.conclusion}</p>
                )}
              </div>
            )}
          </div>
        ))}
        </div>
      </div>

      {/* CTA Section */}
      <section className="px-4 pb-24 md:px-10">
        <div className="cta-banner">
          <div className="cta-copy">
            <h2 className="cta-title">
              {language === 'uz'
                ? 'Sifatli laminat o\'zingiz uchun tanlang'
                : 'Выберите качественный ламинат для себя'}
            </h2>
            <p className="cta-subtitle">
              {language === 'uz'
                ? 'Bizning katalogda 14+ premium kolleksiya mavjud'
                : 'В нашем каталоге более 14 премиум коллекций'}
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

export default AboutLaminatePage
