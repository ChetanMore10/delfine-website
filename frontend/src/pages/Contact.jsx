import { Contact as ContactSection } from '../components/HomeSections.jsx'
import { PageHero } from '../components/PageComponents.jsx'
import { OfficeAddress } from '../components/ContactDetails.jsx'
import Icon from '../components/Icon.jsx'
import { MAPS_DIRECTIONS_URL } from '../data/contactInfo.js'

function Contact() {
  return (
    <>
      <PageHero
        eyebrow="HELP & SUPPORT"
        title="How can we help?"
        description="Technology can be complex. Tell us what you need help with, ask about our services, or share a project idea. Contact our team through the form, email, or phone."
      />
      <ContactSection showHeading={false} />
      <section className="page-location-section">
        <div className="container location-card">
          <span className="location-icon"><Icon name="compass" size={23} /></span>
          <div><span className="eyebrow">FIND OUR OFFICE</span><h2>Visit us in Pune</h2><p><OfficeAddress /></p></div>
          <a className="button button-outline" href={MAPS_DIRECTIONS_URL} target="_blank" rel="noreferrer">Get Directions <Icon name="arrowUpRight" size={16} /></a>
        </div>
      </section>
    </>
  )
}

export default Contact
