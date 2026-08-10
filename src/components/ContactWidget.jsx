import { IconInstagram, IconPhone, IconWhatsapp } from './icons.jsx'
import './ContactWidget.css'

const PHONE_DISPLAY = '+234 811 784 9647'
const PHONE_DIAL = 'tel:+2348117849647'
const WHATSAPP_LINK = 'https://wa.me/2348117849647'
const INSTAGRAM_LINK = 'https://www.instagram.com/themoistureconference/'

// Global, floating above every edition (mounted once in main.jsx) — a fixed
// support widget so a visitor stuck on any page can reach a real person
// without hunting for contact details.
export default function ContactWidget() {
  return (
    <div className="contact-widget" role="group" aria-label="Contact us">
      <a
        className="contact-widget-btn contact-widget-btn-whatsapp"
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp: ${PHONE_DISPLAY}`}
        title="Chat on WhatsApp"
      >
        <IconWhatsapp />
      </a>
      <a
        className="contact-widget-btn contact-widget-btn-instagram"
        href={INSTAGRAM_LINK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow us on Instagram"
        title="Follow us on Instagram"
      >
        <IconInstagram />
      </a>
      <a
        className="contact-widget-btn contact-widget-btn-phone"
        href={PHONE_DIAL}
        aria-label={`Call us: ${PHONE_DISPLAY}`}
        title="Call us"
      >
        <IconPhone />
      </a>
    </div>
  )
}
