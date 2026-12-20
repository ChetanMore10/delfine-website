const OFFICE_ADDRESS_LINES = [
  'Office No-105, 1st Floor, Krishnai Plaza,',
  "above Domino's Pizza, near Kakde City,",
  'Karvenagar, Pune, Maharashtra 411052, India.',
]
const OFFICE_ADDRESS = OFFICE_ADDRESS_LINES.join(' ')
const PHONE_NUMBER = '+91 800-755-9401'
const PHONE_LINK = 'tel:+918007559401'
const EMAIL_ADDRESS = 'contact@delfineindiatech.com'
const EMAIL_LINK = `mailto:${EMAIL_ADDRESS}`
const MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(OFFICE_ADDRESS)}`

export {
  EMAIL_ADDRESS,
  EMAIL_LINK,
  MAPS_DIRECTIONS_URL,
  OFFICE_ADDRESS,
  OFFICE_ADDRESS_LINES,
  PHONE_LINK,
  PHONE_NUMBER,
}
