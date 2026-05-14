import { Link } from 'react-router-dom'
import { brandAssets, team, products } from '../data/siteData'

function AboutPage() {
  return (
    <section className="about-page">
      <div className="about-hero">
        <div className="about-left">
          <div className="section-pill dark">Biz haqimizda</div>
          <h1 className="about-title">
            Har bir uyda
            <span> qulaylik</span>
            <br />
            yaratamiz
          </h1>
          <p className="about-description">
            13 yildan ortiq tajriba bilan biz minglab mijozlarga ishonchli va nafis pol qoplamalarini
            yetkazib beramiz. Maqsadimiz har bir interyerga go'zallik, qulaylik va barqaror sifat olib kirish.
          </p>
          <div className="hero-actions">
            <Link to="/catalog" className="btn-blue">
              Katalogni ko'rish
            </Link>
            <Link to="/contact" className="btn-ghost light">
              Bog'lanish
            </Link>
          </div>
        </div>

        <div className="about-right">
          <img src={brandAssets.aboutInterior} alt="About Laminor" className="h-full w-full object-cover" loading="lazy" />
          <div className="about-stats-grid">
            {[
              ['13+', 'Yil bozorda'],
              ['AC5', '33-sinf sertifikat'],
              ['860', 'kg/m3 HDF zichligi'],
              ['3+', 'Kolleksiya'],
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
            <div className="section-pill">Missiyamiz</div>
            <h2 className="about-section-title">
              Barqarorlik, <span>sifat</span> va ishonch
            </h2>
            <p className="about-text">
              Bizning kompaniyamiz bozorda qurilish va pardozlash materiallarini ishonchli yetkazib beruvchilar
              qatoriga kiradi. Zamonaviy texnologiyalar va yuqori sifatli xom ashyolardan foydalanamiz.
            </p>
            <p className="about-text">
              Barcha mahsulotlar xalqaro sifat standartlariga javob beradi va qat'iy nazoratdan o'tadi. Biz
              materiallarimizning barqarorligi, chidamliligi va xavfsizligini kafolatlaymiz.
            </p>
            <p className="about-text">
              Biz bu yerda to'xtamaymiz. Jamoamiz mahsulotlarni takomillashtirish va yangi g'oyalarni joriy etish
              ustida doimiy ishlaydi.
            </p>

            <div className="values-grid">
              {[
                ['Sifat standarti', 'AC5/33 xalqaro sertifikat'],
                ['Ekologik yondashuv', 'Green Core HDF texnologiyasi'],
                ['Uzoq munosabat', 'Mijozlar bilan ishonchli hamkorlik'],
                ['Innovatsiya', 'Yangi texnologik yechimlar'],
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
          <div className="section-pill">Jamoamiz</div>
          <h2 className="section-title">
            Professional <span>jamoa</span>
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
            <h2 className="cta-title">Hamkor bo'ling</h2>
            <p className="cta-subtitle">
              Mahsulotlarimizni sotishni boshlash yoki showroom uchun taklif olish uchun biz bilan bog'laning.
            </p>
          </div>
          <div className="cta-actions">
            <Link to="/contact" className="btn-white">
              Bog'lanish
            </Link>
          </div>
        </div>
      </section>
    </section>
  )
}

export default AboutPage
