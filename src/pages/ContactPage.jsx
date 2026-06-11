import FancySelect from '../components/ui/FancySelect'
import { contactGoals } from '../data/siteData'
import { useLanguage } from '../context/LanguageContext'
import { t } from '../data/translations'

function ContactPage({ contactForm, contactStatus, onContactChange, onContactGoalChange, onSubmit }) {
  const { language } = useLanguage()

  return (
    <section className="contact-page">
      <div className="contact-hero">
        <div className="section-pill">{t('contact_pill', language)}</div>
        <h1 className="contact-title">
          {t('contact_title_1', language)}<span>{t('contact_title_2', language)}</span>
        </h1>
        <p className="contact-subtitle">
          {t('contact_subtitle', language)}
        </p>
      </div>

      <div className="contact-grid">
        <div className="contact-info">
          {[
            [t('contact_info_phone', language), t('contact_info_phone_value', language), t('contact_info_phone_sub', language)],
            [t('contact_info_email', language), t('contact_info_email_value', language), t('contact_info_email_sub', language)],
            [t('contact_info_address', language), t('contact_info_address_value', language), t('contact_info_address_sub', language)],
            [t('contact_info_social', language), t('contact_info_social_value', language), t('contact_info_social_sub', language)],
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
            <div className="hours-title">{t('contact_hours_title', language)}</div>
            <div className="hours-row">
              <span>{t('contact_hours_mon_fri', language)}</span>
              <span>{t('contact_hours_mon_fri_time', language)}</span>
            </div>
            <div className="hours-row">
              <span>{t('contact_hours_sat', language)}</span>
              <span>{t('contact_hours_sat_time', language)}</span>
            </div>
            <div className="hours-row">
              <span>{t('contact_hours_sun', language)}</span>
              <span className="text-red-500">{t('contact_hours_sun_time', language)}</span>
            </div>
          </div>
        </div>

        <div className="contact-form">
          <div className="form-title">{t('contact_form_title', language)}</div>
          <div className="form-subtitle">{t('contact_form_subtitle', language)}</div>

          <div className="form-grid">
            <label className="form-group">
              <span>{t('contact_form_name', language)} * <span className="text-[var(--color-text-3)] text-sm">{t('contact_form_required', language)}</span></span>
              <input
                name="name"
                value={contactForm.name}
                onChange={onContactChange}
                className="form-input"
                placeholder={t('contact_form_name_placeholder', language)}
              />
            </label>
            <label className="form-group">
              <span>{t('contact_form_phone', language)} * <span className="text-[var(--color-text-3)] text-sm">{t('contact_form_required', language)}</span></span>
              <input
                name="phone"
                value={contactForm.phone}
                onChange={onContactChange}
                className="form-input"
                placeholder={t('contact_form_phone_placeholder', language)}
              />
            </label>
          </div>

          <label className="form-group">
            <span>{t('contact_form_email', language)} <span className="text-[var(--color-text-3)] text-sm">{t('contact_form_optional', language)}</span></span>
            <input
              name="email"
              value={contactForm.email}
              onChange={onContactChange}
              className="form-input"
              placeholder={t('contact_form_email_placeholder', language)}
            />
          </label>

          <label className="form-group">
            <span>{t('contact_form_goal', language)}</span>
            <FancySelect value={contactForm.goal} onChange={onContactGoalChange} options={contactGoals} />
          </label>

          <label className="form-group">
            <span>{t('contact_form_message', language)}</span>
            <textarea
              name="message"
              value={contactForm.message}
              onChange={onContactChange}
              className="form-input min-h-32"
              placeholder={t('contact_form_message_placeholder', language)}
            />
          </label>

          <button type="button" className="form-submit" onClick={onSubmit} disabled={contactStatus === 'loading'}>
            {contactStatus === 'loading'
              ? t('contact_form_loading', language)
              : contactStatus === 'sent'
                ? t('contact_form_sent', language)
                : t('contact_form_submit', language)}
          </button>
          <div className="form-note">{t('contact_form_note', language)}</div>
        </div>
      </div>

      <div className="map-section">
        <div className="map-box">
          <div className="map-pin">LAMINOR</div>
          <div className="map-text">{t('contact_map_text', language)}</div>
        </div>
      </div>
    </section>
  )
}

export default ContactPage
