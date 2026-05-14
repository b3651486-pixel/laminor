import FancySelect from '../components/ui/FancySelect'
import { contactGoals } from '../data/siteData'

function ContactPage({ contactForm, contactStatus, onContactChange, onContactGoalChange, onSubmit }) {
  return (
    <section className="contact-page">
      <div className="contact-hero">
        <div className="section-pill">Aloqa</div>
        <h1 className="contact-title">
          Biz bilan <span>bog'laning</span>
        </h1>
        <p className="contact-subtitle">
          Savollaringiz, takliflaringiz yoki buyurtma berishni xohlaysizmi? Biz sizga tez va aniq javob beramiz.
        </p>
      </div>

      <div className="contact-grid">
        <div className="contact-info">
          {[
            ['Telefon', '+998 XX XXX XX XX', 'Dushanba — Shanba, 9:00 – 18:00'],
            ['Email', 'info@laminor.uz', '24 soat ichida javob beramiz'],
            ['Manzil', "Toshkent, O'zbekiston", 'Showroom va omborimiz'],
            ['Ijtimoiy tarmoqlar', 'Telegram · Instagram', 'Tezroq javob olish uchun'],
          ].map(([label, value, sub]) => (
            <div key={label} className="contact-card">
              <div>
                <div className="contact-label">{label}</div>
                <div className="contact-value">{value}</div>
                <div className="contact-sub">{sub}</div>
              </div>
            </div>
          ))}

          <div className="hours-card">
            <div className="hours-title">Ish vaqtlari</div>
            <div className="hours-row">
              <span>Dushanba – Juma</span>
              <span>9:00 – 18:00</span>
            </div>
            <div className="hours-row">
              <span>Shanba</span>
              <span>10:00 – 16:00</span>
            </div>
            <div className="hours-row">
              <span>Yakshanba</span>
              <span className="text-red-500">Dam olish kuni</span>
            </div>
          </div>
        </div>

        <div className="contact-form">
          <div className="form-title">Xabar yuborish</div>
          <div className="form-subtitle">Formani to'ldiring va biz tez orada siz bilan bog'lanamiz.</div>

          <div className="form-grid">
            <label className="form-group">
              <span>Ism *</span>
              <input
                name="name"
                value={contactForm.name}
                onChange={onContactChange}
                className="form-input"
                placeholder="Ismingiz"
              />
            </label>
            <label className="form-group">
              <span>Telefon *</span>
              <input
                name="phone"
                value={contactForm.phone}
                onChange={onContactChange}
                className="form-input"
                placeholder="+998 XX XXX XX XX"
              />
            </label>
          </div>

          <label className="form-group">
            <span>Email</span>
            <input
              name="email"
              value={contactForm.email}
              onChange={onContactChange}
              className="form-input"
              placeholder="email@example.com"
            />
          </label>

          <label className="form-group">
            <span>Maqsad</span>
            <FancySelect value={contactForm.goal} onChange={onContactGoalChange} options={contactGoals} />
          </label>

          <label className="form-group">
            <span>Xabar</span>
            <textarea
              name="message"
              value={contactForm.message}
              onChange={onContactChange}
              className="form-input min-h-32"
              placeholder="Savolingiz yoki xabaringizni yozing..."
            />
          </label>

          <button type="button" className="form-submit" onClick={onSubmit} disabled={contactStatus === 'loading'}>
            {contactStatus === 'loading'
              ? 'Yuborilmoqda...'
              : contactStatus === 'sent'
                ? 'Xabar yuborildi'
                : 'Yuborish'}
          </button>
          <div className="form-note">Ma'lumotlaringiz xavfsiz saqlanadi</div>
        </div>
      </div>

      <div className="map-section">
        <div className="map-box">
          <div className="map-pin">LAMINOR</div>
          <div className="map-text">Toshkent, O'zbekiston</div>
        </div>
      </div>
    </section>
  )
}

export default ContactPage
