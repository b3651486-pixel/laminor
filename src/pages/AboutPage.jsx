import { Link } from 'react-router-dom'
import { brandAssets, team, products } from '../data/siteData'
import { useLanguage } from '../context/LanguageContext'
import { t } from '../data/translations'

function AboutPage() {
  const { language } = useLanguage()

  return (
    <section className="about-page">
      <div className="about-hero">
        <div className="about-left">
          <div className="section-pill dark">{t('about_pill', language)}</div>
          <h1 className="about-title">
            {t('about_title_1', language)}
            <span> {t('about_title_2', language)}</span>
            <br />
            {t('about_title_3', language)}
          </h1>
          <p className="about-description">
            {t('about_description', language)}
          </p>
          <div className="hero-actions">
            <Link to="/catalog" className="btn-blue">
              {t('about_btn_catalog', language)}
            </Link>
            <Link to="/contact" className="btn-ghost light">
              {t('about_btn_contact', language)}
            </Link>
          </div>
        </div>

        <div className="about-right">
          <img src={brandAssets.aboutInterior} alt="About Laminor" className="h-full w-full object-cover" loading="lazy" />
          <div className="about-stats-grid">
            {[
              ['13+', t('about_stat_1', language)],
              ['AC5', t('about_stat_2', language)],
              ['860', t('about_stat_3', language)],
              ['3+', t('about_stat_4', language)],
            ].map(([value, label]) => (
              <div key={label} className="about-stat">
                <div className="about-stat-value">{value}</div>
                <div className="about-stat-label">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="about-section">
        <div className="about-grid">
          <div className="about-image-panel">
            <img src={products[11].image} alt="Laminor mission" className="h-full w-full object-cover" loading="lazy" />
          </div>

          <div>
            <div className="section-pill">{t('about_mission_pill', language)}</div>
            <h2 className="about-section-title">
              {t('about_mission_title', language)}<span>{t('about_mission_title_blue', language)}</span>{t('about_mission_title_2', language)}
            </h2>
            <p className="about-text">
              {language === 'uz' 
                ? 'Bizning kompaniyamiz bozorda qurilish va pardozlash materiallarini ishonchli yetkazib beruvchilar qatoriga kiradi. Zamonaviy texnologiyalar va yuqori sifatli xom ashyolardan foydalanamiz.'
                : 'Наша компания входит в число надежных поставщиков строительных и отделочных материалов на рынке. Мы используем современные технологии и качественное сырье.'}
            </p>
            <p className="about-text">
              {language === 'uz'
                ? 'Barcha mahsulotlar xalqaro sifat standartlariga javob beradi va qat\'iy nazoratdan o\'tadi. Biz materiallarimizning barqarorligi, chidamliligi va xavfsizligini kafolatlaymiz.'
                : 'Все продукты соответствуют международным стандартам качества и проходят строгий контроль. Мы гарантируем долговечность, надежность и безопасность наших материалов.'}
            </p>
            <p className="about-text">
              {language === 'uz'
                ? 'Biz bu yerda to\'xtamaymiz. Jamoamiz mahsulotlarni takomillashtirish va yangi g\'oyalarni joriy etish ustida doimiy ishlaydi.'
                : 'Мы не останавливаемся на этом. Наша команда постоянно работает над совершенствованием продуктов и внедрением новых идей.'}
            </p>

            <div className="values-grid">
              {[
                [t('about_values_1', language), t('about_values_1_desc', language)],
                [t('about_values_2', language), t('about_values_2_desc', language)],
                [t('about_values_3', language), t('about_values_3_desc', language)],
                [t('about_values_4', language), t('about_values_4_desc', language)],
              ].map(([title, description]) => (
                <div key={title} className="value-card">
                  <div className="value-title">{title}</div>
                  <div className="value-description">{description}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="team-section">
        <div className="section-header">
          <div className="section-pill">{t('about_team_pill', language)}</div>
          <h2 className="section-title">
            {t('about_team_title', language)}<span>{t('about_team_title_blue', language)}</span>
          </h2>
        </div>

        <div className="team-grid">
          {team.map((member) => (
            <article key={member.name} className="team-card">
              <div className={`team-avatar ${member.tone}`}>{member.initials}</div>
              <div className="team-name">{member.name}</div>
              <div className="team-role">{member.role}</div>
              <div className="team-description">{member.description}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="px-4 pb-24 md:px-10">
        <div className="cta-banner">
          <div className="cta-copy">
            <h2 className="cta-title">{t('about_cta_title', language)}</h2>
            <p className="cta-subtitle">
              {t('about_cta_subtitle', language)}
            </p>
          </div>
          <div className="cta-actions">
            <Link to="/contact" className="btn-white">
              {t('about_cta_btn', language)}
            </Link>
          </div>
        </div>
      </section>
    </section>
  )
}

export default AboutPage
