import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import Reveal from '../components/Reveal'
import RevealImage from '../components/RevealImage'
import CountUpText from '../components/CountUpText'
import FAQ from '../components/FAQ'
import Cta from '../components/Cta'
import PropertySearch from '../components/PropertySearch'
import { EnquireLink } from '../components/EnquireModal'
import { HOME_FAQS, MARKET_CARDS, SERVICES, LEADERS } from '../data/site'
import { PROJECTS } from '../data/config'
import { IMG } from '../data/images'
import useTitle from '../hooks/useTitle'

const STAGGER_MS = 90

const FEATURED_SLUGS = ['trump-towers-pune', 'vtp-aurelia', 'yoo-pune']
const FEATURED_PROPERTIES = FEATURED_SLUGS.map((slug) => PROJECTS.find((project) => project.slug === slug)).filter(Boolean).map((project) => ({
  title: project.name,
  market: project.city,
  meta: `${project.propertyType[0].toUpperCase()}${project.propertyType.slice(1)} · ${project.requirement[0].toUpperCase()}${project.requirement.slice(1)}`,
  image: project.image,
  route: `/projects/${project.propertyType}/${project.slug}`,
}))

const JOURNEY = [
  ['01', 'Define', 'Clarify the market, purpose, property type, budget and timing behind the requirement.'],
  ['02', 'Discover', 'Review relevant, verified opportunities rather than an unstructured volume of listings.'],
  ['03', 'Evaluate', 'Discuss practical details, ask the right questions and compare the options with greater context.'],
  ['04', 'Coordinate', 'Arrange conversations, visits and next steps through one professional point of contact.'],
]

export default function Home() {
  const heroRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress: heroProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY = useTransform(heroProgress, [0, 1], reduceMotion ? ['0%', '0%'] : ['-10%', '10%'])
  useTitle('Nobelcrest Properties | Real Estate Consultancy in India & Dubai', 'Explore residential and commercial real estate opportunities across Pune, Mumbai and Dubai. Pune enquiries also include industrial property and land.', [
    { '@context': 'https://schema.org', '@type': 'Organization', name: 'Nobelcrest Properties LLP', url: window.location.origin, description: 'Relationship-driven real estate consultancy serving residential and commercial property requirements across India and Dubai, with Pune support for industrial property and land.', areaServed: ['Pune', 'Mumbai', 'Dubai'] },
    { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Nobelcrest Properties LLP', url: window.location.origin },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: HOME_FAQS.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) },
  ])
  return <>
    <div className="pin-stack pin-stack-hero">
      <div className="home-hero hero-modern pin-panel" ref={heroRef}>
        <motion.div className="hero-bg-layer" style={{ backgroundImage: `url(${IMG.glass})`, y: heroY }} />
        <div className="hero-grain" />
        <div className="wrap hero-copy"><div className="hero-serial"><span>NCP</span><i /> <span>IND · UAE</span></div><p className="hero-kicker">A considered approach to real estate</p><h1><span>Property Consultant</span><em>without the noise.</em></h1><p>Nobelcrest helps clients navigate residential and commercial opportunities across Pune, Mumbai and Dubai. In Pune, our enquiries also cover industrial property and land.</p><div className="actions"><Link className="btn" to="/projects">Explore Opportunities</Link><EnquireLink className="btn ghost">Begin a Conversation</EnquireLink></div></div>
        <div className="hero-side-note"><span>Scroll to discover</span><i /></div>
      </div>
    </div>
    <div className="search-shell"><div className="wrap"><PropertySearch /></div></div>

    <div className="brand-marquee" aria-hidden="true"><div><span>Residential</span><i>✦</i><span>Commercial</span><i>✦</i><span>Pune</span><i>✦</i><span>Mumbai</span><i>✦</i><span>Dubai</span><i>✦</i><span>Buy</span><i>✦</i><span>Sell</span><i>✦</i><span>Rent</span><i>✦</i><span>Lease</span><i>✦</i><span>Residential</span><i>✦</i><span>Commercial</span></div></div>

    <section className="intro-statement"><div className="wrap editorial-split">
      <Reveal><span className="eyebrow">Nobelcrest Properties LLP</span><h2>Clarity starts with your requirement.</h2></Reveal>
      <Reveal><p className="lead">Property decisions are rarely one-size-fits-all. Location, purpose, budget, timing and long-term plans all matter.</p><p>Nobelcrest brings these factors together to help clients evaluate opportunities with greater clarity. We understand the requirement, present relevant options and coordinate the conversation professionally from enquiry onward.</p><Link className="text-link" to="/about-us">Discover our approach</Link></Reveal>
    </div></section>

    <section className="preview-section"><div className="wrap"><div className="section-head row-head"><div><span className="eyebrow">Featured Projects</span><h2>A more composed way to discover.</h2><p>A look at verified residential developments currently available through Nobelcrest.</p></div><Link className="text-link" to="/projects">Open property explorer</Link></div><div className="preview-grid">{FEATURED_PROPERTIES.map((property, index) => <Reveal as={Link} to={property.route} className={`preview-card preview-${index + 1}`} style={{ transitionDelay: `${index * STAGGER_MS}ms` }} key={property.title}><div className="preview-image"><RevealImage src={property.image} alt={`${property.title}, ${property.market}`} delay={index * 0.08} /></div><div className="preview-copy"><p>{property.market}</p><h3>{property.title}</h3><div><span>{property.meta}</span><b>View Details ↗</b></div></div></Reveal>)}</div></div></section>

    <section className="markets-section market-editorial"><div className="wrap"><div className="section-head"><span className="eyebrow">Our Markets</span><h2>Two markets.<br /><em>One point of view.</em></h2></div><div className="market-grid">{MARKET_CARDS.map((market, index) => <Reveal className="market-card" style={{ transitionDelay: `${index * STAGGER_MS}ms` }} key={market.title}><RevealImage src={market.image} alt={`${market.title} real estate market`} delay={index * 0.08} /><div className="market-number">0{index + 1}</div><div className="market-content"><span>{index === 0 ? 'Maharashtra' : 'United Arab Emirates'}</span><h3>{market.title}</h3><p>{market.detail}</p><Link to={`/contact-us?category=${market.title.toLowerCase()}`}>Discuss this market ↗</Link></div></Reveal>)}</div></div></section>

    <section className="journey-section"><div className="wrap journey-layout"><div className="journey-sticky"><span className="eyebrow">The Nobelcrest Method</span><h2>Guidance that moves at the pace of the decision.</h2><p>Clear stages, relevant information and no unnecessary pressure.</p><EnquireLink className="text-link">Start your requirement</EnquireLink></div><div className="journey-cards">{JOURNEY.map(([number, title, copy], index) => <Reveal key={title} style={{ transitionDelay: `${index * STAGGER_MS}ms` }}><span>{number}</span><h3>{title}</h3><p>{copy}</p></Reveal>)}</div></div></section>

    <section className="services-modern"><div className="wrap"><div className="section-head row-head"><div><span className="eyebrow">How We Help</span><h2>Expertise for every side of the move.</h2></div><Link className="text-link" to="/services">View all services</Link></div><div className="service-list-modern">{SERVICES.slice(0, 6).map(([title, copy], index) => <Reveal as={Link} to="/services" key={title} style={{ transitionDelay: `${index * STAGGER_MS}ms` }}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p><i>↗</i></Reveal>)}</div></div></section>

    <div className="pin-stack pin-stack-why">
      <div className="dark-section why-modern pin-panel"><div className="wrap"><div className="why-title"><span className="eyebrow">Why Nobelcrest</span><h2>A relationship-led advisory, designed around better decisions.</h2></div><div className="why-grid"><Reveal><strong>01</strong><h3>Context first</h3><p>We begin with the purpose and priorities behind the requirement—not the first available listing.</p></Reveal><Reveal style={{ transitionDelay: `${STAGGER_MS}ms` }}><strong>02</strong><h3>Verified detail</h3><p>Property information is published and circulated only when it has been checked against supplied sources.</p></Reveal><Reveal style={{ transitionDelay: `${STAGGER_MS * 2}ms` }}><strong>03</strong><h3>Cross-market perspective</h3><p>Experience across India and the UAE supports clearer conversations across Pune, Mumbai and Dubai.</p></Reveal><Reveal style={{ transitionDelay: `${STAGGER_MS * 3}ms` }}><strong>04</strong><h3>One professional connection</h3><p>From initial enquiry to coordinated next steps, communication stays structured and personal.</p></Reveal></div></div></div>
    </div>

    <section className="leadership-section pin-reveal"><div className="wrap"><div className="section-head row-head"><div><span className="eyebrow">Leadership</span><h2>Experience behind every conversation.</h2></div><Link className="text-link" to="/about-us">Meet our team</Link></div><div className="leadership-preview">{LEADERS.map((person, index) => <Reveal key={person.name} style={{ transitionDelay: `${index * STAGGER_MS}ms` }}><div className="leader-initial">{person.name.split(' ').map((part) => part[0]).slice(0, 2).join('')}</div><span>0{index + 1}</span><p>{person.role}</p><h3>{person.name}</h3><CountUpText as="strong" text={person.experience} /></Reveal>)}</div></div></section>

    <section className="insight-band"><div className="wrap"><div><span className="eyebrow">A Useful Starting Point</span><h2>Know what to ask before you shortlist.</h2></div><div className="insight-links"><Link to="/services"><span>01</span><b>How our advisory process works</b><i>↗</i></Link><Link to="/projects"><span>02</span><b>Browse by property requirement</b><i>↗</i></Link><Link to="/contact-us"><span>03</span><b>Prepare your property enquiry</b><i>↗</i></Link></div></div></section>

    <section className="faq-section"><div className="wrap faq-layout"><div><span className="eyebrow">Frequently Asked Questions</span><h2>Start with a clearer view.</h2><p>Simple answers to the questions clients most often ask before beginning a property conversation.</p></div><FAQ items={HOME_FAQS} /></div></section>
    <Cta title="Your Next Property Move Starts With a Clearer Conversation." text="Tell us the market, property type and purpose you have in mind. We will help you understand the next step." />
  </>
}
