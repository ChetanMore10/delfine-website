import { Services as ServicesSection } from '../components/HomeSections.jsx'
import { PageCTA, PageHero } from '../components/PageComponents.jsx'

function Services() {
  return (
    <>
      <PageHero
        eyebrow="OUR SERVICES"
        title="Gain insights and improve your business with IT solutions."
        description="Explore software, web and mobile development, cloud, data, design, and digital services to support your business goals."
      />
      <section className="page-intro-strip">
        <div className="container"><p>We work with you to understand your objectives, budget, timeline, and existing infrastructure, then shape services around the needs of your business.</p></div>
      </section>
      <ServicesSection />
      <section className="page-section page-process-section">
        <div className="container process-layout">
          <div className="page-section-heading"><span className="eyebrow">HOW WE WORK</span><h2>Clear steps, collaborative delivery.</h2><p>We keep the process focused on shared understanding and useful outcomes.</p></div>
          <div className="process-steps">
            {['Understand your goals and context', 'Plan around your needs', 'Build, test, and refine together', 'Support your next steps'].map((step, index) => <div className="process-step" key={step}><span>0{index + 1}</span><h3>{step}</h3></div>)}
          </div>
        </div>
      </section>
      <PageCTA title="Have a challenge in mind?" text="Let’s discuss the right service or combination of services for your project." buttonText="Discuss Your Project" />
    </>
  )
}

export default Services
