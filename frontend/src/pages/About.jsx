import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { PageCTA, PageHero } from '../components/PageComponents.jsx'
import { WhyChooseUs } from '../components/HomeSections.jsx'

const values = [
  { icon: 'heart', title: 'Customer focus', description: 'We listen carefully and shape our work around client needs and goals.' },
  { icon: 'sparkles', title: 'Innovation', description: 'We stay open to useful ideas and thoughtful ways to solve business challenges.' },
  { icon: 'check', title: 'Integrity', description: 'We value honest communication, responsibility, and quality in our work.' },
  { icon: 'support', title: 'Teamwork', description: 'We collaborate with clients and colleagues to make progress together.' },
]

function About() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT DELFINE"
        title="Delfine India Technology"
        description="We bring software, engineering, cloud, and digital services together to help businesses move forward."
      />
      <section className="page-section">
        <div className="container about-intro">
          <div>
            <span className="eyebrow">WHO WE ARE</span>
            <h2>A technology partner for your business goals.</h2>
          </div>
          <div className="about-copy">
            <p>Established in 2020, Delfine India Technology works across software development, software testing, SAP, digital marketing, cloud, and quality engineering. Our team supports businesses of different sizes with technology services and digital transformation.</p>
            <p>We are committed to providing thoughtful IT services and support, staying curious about new technology, and working closely with clients to understand their goals and existing needs.</p>
            <Link className="text-link" to="/contact">Talk with our team <Icon name="arrowUpRight" size={17} /></Link>
          </div>
        </div>
      </section>
      <section className="page-section page-section-muted">
        <div className="container mission-grid">
          <article className="mission-card"><span className="eyebrow">OUR MISSION</span><h2>Help businesses succeed through quality IT services and support.</h2><p>We work to understand each business need and provide technology solutions with care.</p></article>
          <article className="mission-card mission-card-blue"><span className="eyebrow">OUR VISION</span><h2>Help organizations make confident progress through technology.</h2><p>We value practical ideas, trusted partnerships, and thoughtful digital transformation.</p></article>
        </div>
      </section>
      <section className="page-section">
        <div className="container">
          <div className="page-section-heading"><span className="eyebrow">OUR TEAM & VALUES</span><h2>People working toward your goals</h2><p>Our team brings experience across engineering, testing, automation, DevOps, performance and security testing, IoT, and digitalization.</p></div>
          <div className="page-card-grid page-card-grid-four">{values.map((value) => <article className="page-info-card" key={value.title}><span className="icon-tile"><Icon name={value.icon} /></span><h3>{value.title}</h3><p>{value.description}</p></article>)}</div>
        </div>
      </section>
      <WhyChooseUs />
      <PageCTA title="Let’s explore what we can build together." text="Share your idea or challenge, and start a conversation with our team." />
    </>
  )
}

export default About
