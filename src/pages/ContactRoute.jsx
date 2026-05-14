import { useOutletContext } from 'react-router-dom'
import ContactPage from './ContactPage'

function ContactRoute() {
  const {
    contactForm,
    contactStatus,
    handleContactChange,
    handleContactGoalChange,
    submitContact,
  } = useOutletContext()

  return (
    <ContactPage
      contactForm={contactForm}
      contactStatus={contactStatus}
      onContactChange={handleContactChange}
      onContactGoalChange={handleContactGoalChange}
      onSubmit={submitContact}
    />
  )
}

export default ContactRoute
