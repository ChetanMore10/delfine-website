import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { ContactMethods, OfficeAddress } from './ContactDetails.jsx'
import { industries, projects } from '../data/homepageData.js'

const services = [
  { icon: 'code', title: 'Software Development', text: 'Custom software built around your business needs, workflows, and goals.' },
  { icon: 'monitor', title: 'Web & App Development', text: 'User-friendly websites and web applications that help your business serve customers and grow.' },
  { icon: 'sparkles', title: 'Digital Marketing & SEO', text: 'Improve online visibility and connect with people looking for your products and services.' },
  { icon: 'phone', title: 'Mobile App Development', text: 'Custom iOS and Android apps that keep your customers connected with your business.' },
  { icon: 'monitor', title: 'Graphics Designing', text: 'Create clear, engaging visuals for your brand, marketing materials, and digital experiences.' },
  { icon: 'layers', title: 'CGI/3D Modeling Services', text: 'Bring product and architectural ideas to life with 3D models and visualizations.' },
  { icon: 'briefcase', title: 'Recruitment Solutions', text: 'Connect your business with technology talent through focused recruitment support.' },
  { icon: 'cpu', title: 'Agile and DevOps', text: 'Improve collaboration and streamline software development, testing, and delivery.' },
  { icon: 'layers', title: 'OMR/OCR Scanning', text: 'Capture information from forms and documents through OMR and OCR workflows.' },
  { icon: 'cpu', title: 'Machine Learning Solutions', text: 'Apply machine learning to business data and workflows to explore smarter automation and decisions.' },
  { icon: 'globe', title: 'Cloud Solutions', text: 'Plan and build cloud environments for flexible business applications and services.' },
  { icon: 'compass', title: 'Data Analytics', text: 'Explore business data to reveal trends and support better-informed decisions.' },
]

const benefits = [
  ['Understand your goals', 'We work with you to clarify objectives, timelines, budget, and existing infrastructure.'],
  ['Identify trends and opportunities', 'Use data and technical insight to help uncover patterns relevant to your business.'],
  ['Make informed decisions', 'Bring useful information together to support clear, confident choices.'],
  ['Improve operational efficiency', 'Explore practical ways to simplify workflows and help teams work effectively.'],
  ['Plan for what comes next', 'Shape solutions around your current needs and future business direction.'],
]

function SectionHeading({ eyebrow, title, text, centered = false }) {
  return (
    <div className={`section-heading${centered ? ' centered' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-grid-pattern" aria-hidden="true" />
      <div className="container hero-layout">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> TECHNOLOGY WITH PURPOSE</span>
          <h1>Accelerate your business <span>with IT services.</span></h1>
          <p>Delfine India Technology brings software, web and mobile development, cloud, digital marketing, and more together to help businesses move forward.</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/#services">Explore Our Services <Icon name="arrow" size={17} /></Link>
            <Link className="button button-outline" to="/#contact">Contact Us</Link>
          </div>
          <div className="hero-note"><span className="note-line" /> A technology partner for your next chapter</div>
        </div>
        <div className="hero-visual" aria-label="Abstract technology network illustration" role="img">
          <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
          <div className="visual-glow" />
          <div className="visual-core"><span className="core-symbol">D</span><span className="core-caption">DIGITAL<br />POSSIBILITY</span></div>
          <div className="visual-node node-code"><Icon name="code" size={23} /></div>
          <div className="visual-node node-cloud"><Icon name="globe" size={23} /></div>
          <div className="visual-node node-data"><Icon name="layers" size={23} /></div>
          <div className="visual-node node-spark"><Icon name="sparkles" size={21} /></div>
          <div className="visual-label label-top">IDEAS INTO IMPACT <span>↗</span></div>
          <div className="visual-label label-bottom"><span className="status-dot" /> BUILT AROUND YOU</div>
          <div className="visual-cross cross-one">+</div><div className="visual-cross cross-two">+</div>
        </div>
      </div>
      <div className="container hero-bottom">
        <span>YOUR IDEAS, ENGINEERED FOR TOMORROW</span>
        <Link to="/#about">Discover Delfine <Icon name="arrow" size={15} /></Link>
      </div>
    </section>
  )
}

function CompanyIntro() {
  return (
    <section className="intro-section section-pad" id="about">
      <div className="container intro-layout">
        <div className="intro-art">
          <div className="intro-art-grid" />
          <div className="intro-art-card"><span className="intro-card-mark"><Icon name="sparkles" size={28} /></span><strong>People first.<br />Technology forward.</strong><span>DELFINE INDIA TECHNOLOGY</span></div>
          <div className="intro-art-caption"><span className="caption-dot" /> IDEAS, MEET EXECUTION</div>
        </div>
        <div className="intro-copy">
          <SectionHeading eyebrow="A LITTLE ABOUT US" title={<>Technology should move<br className="desktop-break" /> your business forward.</>} />
          <p>Delfine India Technology works across software development and testing, SAP, digital marketing, cloud, and quality engineering. We help businesses explore practical technology solutions for their goals.</p>
          <p>From a new digital product to improving existing processes, our team works with you to understand the challenge and shape an approach around your needs.</p>
          <Link className="text-link" to="/about">Learn More <Icon name="arrowUpRight" size={17} /></Link>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="services-section section-pad" id="services">
      <div className="container">
        <SectionHeading centered eyebrow="WHAT WE DO" title="Solutions built around your ambition" text="From a single idea to a complete digital ecosystem, we bring the right expertise to help you move forward." />
        <div className="service-grid">
          {services.map((service, index) => (
            <article className="service-card" key={service.title}>
              <div className="service-card-top"><span className="icon-tile"><Icon name={service.icon} /></span><span className="card-index">{String(index + 1).padStart(2, '0')}</span></div>
              <h3>{service.title}</h3><p>{service.text}</p>
              <Link to="/contact" aria-label={`Discuss ${service.title}`}><Icon name="arrowUpRight" size={18} /></Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function WhyChooseUs() {
  return (
    <section className="why-section section-pad">
      <div className="container why-layout">
        <div className="why-copy">
          <SectionHeading eyebrow="THE DELFINE DIFFERENCE" title={<>Good technology starts<br className="desktop-break" /> with good partnership.</>} text="We believe the best outcomes come from listening closely, working openly, and caring about the details." />
          <Link className="button button-primary" to="/contact">Let’s work together <Icon name="arrowUpRight" size={16} /></Link>
        </div>
        <div className="benefit-list">
          {benefits.map(([title, text], index) => (
            <div className="benefit-item" key={title}>
              <span className="benefit-number">0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div><Icon className="benefit-check" name="check" size={20} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Statistics() {
  return (
    <section className="stats-section">
      <div className="container stats-inner">
        <div className="stats-intro"><span className="eyebrow">OUR JOURNEY, IN NUMBERS</span><h2>Progress worth<br />measuring.</h2><p>These are editable placeholders—not verified company statistics.</p></div>
        <div className="stat-item"><strong>[XX]+</strong><span>Projects delivered</span><small>PLACEHOLDER</small></div>
        <div className="stat-item"><strong>[XX]</strong><span>Team members</span><small>PLACEHOLDER</small></div>
        <div className="stat-item"><strong>[XX]+</strong><span>Client partnerships</span><small>PLACEHOLDER</small></div>
      </div>
    </section>
  )
}

function Industries() {
  return (
    <section className="industries-section section-pad" id="industries">
      <div className="container">
        <SectionHeading eyebrow="INDUSTRIES WE SERVE" title="Technology for every kind of progress" text="We shape digital solutions for the distinct challenges and opportunities across a range of industries." />
        <div className="industry-grid">
          {industries.map((industry) => (
            <article className="industry-card" key={industry.title}><span className="industry-icon"><Icon name={industry.icon} size={23} /></span><div><h3>{industry.title}</h3><p>{industry.text}</p></div><Icon className="industry-arrow" name="arrowUpRight" size={17} /></article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section className="projects-section section-pad" id="projects">
      <div className="container">
        <div className="projects-heading"><SectionHeading eyebrow="SELECTED WORK" title="A glimpse of what’s possible" text="Concept projects shown for layout demonstration. These are placeholders, not Delfine client engagements." /><Link className="text-link project-link" to="/#contact">Start a project <Icon name="arrowUpRight" size={17} /></Link></div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <div className={`project-art ${project.color}`}><div className="project-art-window"><div className="window-bar"><span /><span /><span /></div><div className="window-content"><span className="window-line line-long" /><span className="window-line line-short" /><div className="window-blocks"><span /><span /><span /></div><div className="window-chart"><span /><span /><span /><span /><span /><span /><span /></div></div></div><div className="project-art-icon"><Icon name={project.icon} size={23} /></div><span className="concept-label">SAMPLE CONCEPT</span></div>
              <div className="project-info"><span className="project-tag">{project.tag}</span><h3>{project.title}</h3><p>{project.text}</p><Link to="/#contact" aria-label={`Discuss a project like ${project.title}`}><Icon name="arrowUpRight" size={17} /></Link></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="testimonial-section section-pad">
      <div className="container testimonial-layout">
        <div className="testimonial-heading"><SectionHeading eyebrow="A NOTE ON TESTIMONIALS" title="Trust is built through real experiences." text="We value the people we work with. Authentic customer stories will appear here once they are available and approved." /></div>
        <div className="testimonial-placeholder"><span className="quote-mark">“</span><p>Sample testimonial content will be added here after receiving approval from a real customer.</p><div className="sample-profile"><span className="profile-placeholder">S</span><span><strong>Sample content</strong><small>Placeholder · Not a customer quote</small></span></div><span className="sample-stamp">SAMPLE UI</span></div>
      </div>
    </section>
  )
}

function CallToAction() {
  return (
    <section className="cta-section">
      <div className="container cta-inner"><div><span className="eyebrow">READY WHEN YOU ARE</span><h2>Have a big idea?<br /><span>Let’s make it real.</span></h2><p>Tell us what you’re working on. We’d love to explore what we can build together.</p></div><Link className="button button-light" to="/#contact">Discuss Your Project <Icon name="arrowUpRight" size={17} /></Link><div className="cta-orb" aria-hidden="true" /></div>
    </section>
  )
}

function createSubmissionId() {
  if (typeof window.crypto?.randomUUID === 'function') {
    return window.crypto.randomUUID()
  }

  if (typeof window.crypto?.getRandomValues === 'function') {
    const bytes = new Uint8Array(16)
    window.crypto.getRandomValues(bytes)
    bytes[6] = (bytes[6] & 0x0f) | 0x40
    bytes[8] = (bytes[8] & 0x3f) | 0x80
    const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0'))
    return `${hex.slice(0, 4).join('')}-${hex.slice(4, 6).join('')}-${hex.slice(6, 8).join('')}-${hex.slice(8, 10).join('')}-${hex.slice(10).join('')}`
  }

  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (character) => {
    const random = Math.floor(Math.random() * 16)
    const value = character === 'x' ? random : (random & 0x3) | 0x8
    return value.toString(16)
  })
}

function isGoogleScriptResponseOrigin(origin) {
  return origin === 'https://script.google.com'
    || origin === 'https://script.googleusercontent.com'
}

function isResponseFrameOrDescendant(source, responseFrame) {
  if (!source || !responseFrame) {
    return false
  }

  const pendingFrames = [responseFrame]
  const visitedFrames = new Set()

  while (pendingFrames.length > 0) {
    const frame = pendingFrames.pop()
    if (visitedFrames.has(frame)) {
      continue
    }
    visitedFrames.add(frame)

    if (frame === source) {
      return true
    }

    try {
      for (let index = 0; index < frame.frames.length; index += 1) {
        pendingFrames.push(frame.frames[index])
      }
    } catch {
      // Cross-origin frame enumeration is restricted by the browser.
    }
  }

  return false
}

function Contact({ showHeading = true }) {
  const [formMessage, setFormMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const formRef = useRef(null)
  const responseFrameRef = useRef(null)
  const submissionIdInputRef = useRef(null)
  const isSubmittingRef = useRef(false)
  const submissionIdRef = useRef(null)
  const submissionPayloadRef = useRef(null)
  const submissionTimeoutRef = useRef(null)
  const scriptUrl = import.meta.env.VITE_GOOGLE_SCRIPT_URL?.trim()

  useEffect(() => {
    function handleSubmissionResponse(event) {
      const responseFrame = responseFrameRef.current
      const currentSubmissionId = submissionIdRef.current
      if (!responseFrame || !currentSubmissionId) {
        return
      }

      if (event.origin !== 'null' && !isGoogleScriptResponseOrigin(event.origin)) {
        return
      }

      if (!isResponseFrameOrDescendant(event.source, responseFrame.contentWindow)) {
        return
      }

      let data
      if (typeof event.data === 'string') {
        try {
          data = JSON.parse(event.data)
        } catch {
          return
        }
      } else if (event.data && typeof event.data === 'object') {
        data = event.data
      } else {
        return
      }

      if (data === null || Array.isArray(data) || typeof data !== 'object') {
        return
      }

      if (data.type !== 'delfine-contact-response') {
        return
      }

      if (
        typeof data.success !== 'boolean'
        || typeof data.message !== 'string'
        || data.submissionId !== currentSubmissionId
        || (data.notificationSent !== undefined && typeof data.notificationSent !== 'boolean')
      ) {
        return
      }

      window.clearTimeout(submissionTimeoutRef.current)
      isSubmittingRef.current = false
      setIsSubmitting(false)

      if (!data.success) {
        setFormMessage(data.message)
        return
      }

      formRef.current?.reset()
      submissionIdRef.current = null
      submissionPayloadRef.current = null
      setFormMessage(data.notificationSent === false
        ? 'Thank you! Your message has been received, but our email notification could not be sent.'
        : 'Thank you! Your message has been sent successfully. We will contact you soon.')
    }

    window.addEventListener('message', handleSubmissionResponse)
    return () => {
      window.removeEventListener('message', handleSubmissionResponse)
      window.clearTimeout(submissionTimeoutRef.current)
    }
  }, [])

  function handleSubmit(event) {
    const form = event.currentTarget

    if (isSubmittingRef.current) {
      event.preventDefault()
      return
    }

    if (!scriptUrl) {
      event.preventDefault()
      setFormMessage('The contact form is temporarily unavailable. Please contact us by phone or email.')
      return
    }

    const requiredFields = ['name', 'email', 'subject', 'message']
    if (requiredFields.some((fieldName) => !form.elements.namedItem(fieldName).value.trim())) {
      event.preventDefault()
      setFormMessage('Please complete all required fields.')
      return
    }

    for (const fieldName of ['name', 'email', 'phone', 'subject', 'message']) {
      const field = form.elements.namedItem(fieldName)
      field.value = field.value.trim()
    }

    const submissionPayload = JSON.stringify(
      ['name', 'email', 'phone', 'subject', 'message']
        .map((fieldName) => form.elements.namedItem(fieldName).value),
    )
    if (submissionPayload !== submissionPayloadRef.current) {
      submissionIdRef.current = createSubmissionId()
      submissionPayloadRef.current = submissionPayload
    }

    const submissionId = submissionIdRef.current
    submissionIdRef.current = submissionId
    submissionIdInputRef.current.value = submissionId

    isSubmittingRef.current = true
    setIsSubmitting(true)
    setFormMessage('')
    submissionTimeoutRef.current = window.setTimeout(() => {
      isSubmittingRef.current = false
      setIsSubmitting(false)
      setFormMessage('We could not receive confirmation from the contact service. The Google Apps Script deployment may need to be set to “Anyone,” or it may need to be redeployed. Your message may not have been saved.')
    }, 30000)
  }

  return (
    <section className="contact-section section-pad" id="contact">
      <div className="container contact-layout">
        <div className="contact-copy">{showHeading && <SectionHeading eyebrow="GET IN TOUCH" title="Let’s start a conversation." text="Share a little about your project or challenge. Our team will be glad to hear from you." />}<div className="contact-detail"><span className="contact-detail-icon"><Icon name="compass" size={20} /></span><div><strong>Visit our office</strong><p><OfficeAddress /></p></div></div><div className="contact-detail"><span className="contact-detail-icon"><Icon name="support" size={20} /></span><div><strong>Phone & email</strong><p className="contact-methods"><ContactMethods /></p></div></div></div>
        <form
          action={scriptUrl || undefined}
          acceptCharset="UTF-8"
          className="contact-form"
          id="contact-form"
          method="post"
          onSubmit={handleSubmit}
          ref={formRef}
          target="contact-submission-response"
          aria-busy={isSubmitting}
        >
          <div className="form-heading"><h3>Tell us about your project</h3><p>Fields marked with * are required.</p></div>
          <div className="form-row"><label>Name *<input autoComplete="name" maxLength="100" name="name" placeholder="Your name" required /></label><label>Email *<input autoComplete="email" maxLength="150" name="email" placeholder="you@company.com" required type="email" /></label></div>
          <div className="form-row"><label>Phone<input autoComplete="tel" maxLength="20" name="phone" placeholder="Your phone number (optional)" type="tel" /></label><label>Subject *<input maxLength="150" name="subject" placeholder="How can we help?" required /></label></div>
          <label>Message *<textarea maxLength="2000" name="message" placeholder="A few details about what you have in mind..." required rows="4" /></label>
          <div className="contact-honeypot" aria-hidden="true"><label>Leave this field empty<input autoComplete="off" name="website" tabIndex="-1" /></label></div>
          <input name="responseOrigin" type="hidden" value={window.location.origin} readOnly />
          <input name="submissionId" type="hidden" defaultValue="" ref={submissionIdInputRef} />
          <button className="button button-primary form-submit" disabled={isSubmitting} type="submit">{isSubmitting ? 'Sending...' : 'Send Message'} <Icon name="arrowUpRight" size={16} /></button>
          <p className="form-feedback" role="status" aria-live="polite">{formMessage}</p>
        </form>
        <iframe
          aria-hidden="true"
          className="contact-response-frame"
          name="contact-submission-response"
          ref={responseFrameRef}
          tabIndex="-1"
          title="Contact form response"
        />
      </div>
    </section>
  )
}

export { CallToAction, CompanyIntro, Contact, Hero, Industries, Projects, Services, Statistics, Testimonials, WhyChooseUs }
