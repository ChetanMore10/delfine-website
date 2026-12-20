import { EMAIL_ADDRESS, EMAIL_LINK, MAPS_DIRECTIONS_URL, OFFICE_ADDRESS_LINES, PHONE_LINK, PHONE_NUMBER } from '../data/contactInfo.js'

function OfficeAddress({ className = '' }) {
  return (
    <a className={`contact-info-link ${className}`} href={MAPS_DIRECTIONS_URL} target="_blank" rel="noreferrer">
      {OFFICE_ADDRESS_LINES.map((line) => <span className="contact-address-line" key={line}>{line}</span>)}
    </a>
  )
}

function ContactMethods() {
  return (
    <>
      <a className="contact-info-link" href={PHONE_LINK}>{PHONE_NUMBER}</a>
      <a className="contact-info-link" href={EMAIL_LINK}>{EMAIL_ADDRESS}</a>
    </>
  )
}

export { ContactMethods, OfficeAddress }
