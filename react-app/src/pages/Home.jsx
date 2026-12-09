import { Link } from 'react-router-dom'
import HeroSlideshow from '../components/HeroSlideshow'
import ShapeReveal from '../components/ShapeReveal'
import ClipRevealImage from '../components/ClipRevealImage'
import WordReveal from '../components/WordReveal'
import InlineEnquiryForm from '../components/InlineEnquiryForm'
import Reveal from '../components/Reveal'
import { PROJECTS } from '../data/config'
import { IMG } from '../data/images'
import { SERVICES, LEADERS } from '../data/site'
import useTitle from '../hooks/useTitle'

const featured = PROJECTS.filter((p) => ['trump-towers-pune', 'vtp-aurelia', 'yoo-pune'].includes(p.slug))
const slides = [
  { src: featured[0]?.heroImage || IMG.glass },
  { src: featured[1]?.heroImage || IMG.tower },
  { src: featured[2]?.heroImage || IMG.home },
  { src: IMG.office },
]

export default function Home() {
  useTitle('Nobelcrest Properties | Real Estate Consultancy in India & Dubai', 'Explore residential and commercial real estate opportunities across Pune, Mumbai and Dubai.')
  return <>
    <HeroSlideshow slides={slides} />
    <section className="rd-intro"><div className="wrap rd-two-col"><Reveal><span className="rd-label rd-gold">Nobelcrest Properties LLP</span><h2 className="rd-h2">A more considered way to move through real estate.</h2></Reveal><Reveal><p className="rd-lead">Property decisions are rarely one-size-fits-all. Location, purpose, budget, timing and long-term plans all matter.</p><p>We bring these factors together to help clients evaluate opportunities with greater clarity. From the first enquiry to the next step, the conversation stays relevant, personal and professionally coordinated.</p><Link className="rd-link-underline" to="/about-us">Discover our approach</Link></Reveal></div></section>
    <ShapeReveal image={featured[0]?.heroImage || IMG.glass} caption="Nobelcrest · India & UAE" />
    <section className="rd-statement"><div className="wrap"><span className="rd-label rd-gold">A clearer point of view</span><WordReveal as="h2" className="rd-h2" text="The right property conversation begins with understanding what matters to you." /></div></section>
    <section className="rd-projects"><div className="wrap"><div className="rd-section-head"><div><span className="rd-label rd-gold">Selected opportunities</span><h2 className="rd-h2">Places with a point of view.</h2></div><Link className="rd-link-underline" to="/projects">View all projects</Link></div><div className="rd-project-grid">{featured.map((p, i) => <Link className={`rd-project-card rd-project-${i + 1}`} to={`/projects/${p.propertyType}/${p.slug}`} key={p.slug}><ClipRevealImage src={p.image} alt={p.imageAlt} direction={i === 1 ? 'right' : 'left'} /><div className="rd-project-shade" /><div className="rd-project-copy"><span className="rd-label">{p.city} · {p.requirement}</span><h3>{p.name}</h3><p>{p.description}</p><b>Explore project <i>↗</i></b></div></Link>)}</div></div></section>
    <section className="rd-collage"><div className="wrap rd-collage-grid"><ClipRevealImage src={featured[1]?.gallery?.[2]?.src || featured[1]?.image || IMG.tower} alt="Nobelcrest architectural project" direction="left" /><div><span className="rd-label rd-gold">Perspective matters</span><h2 className="rd-h2">Architecture, context, and the details between.</h2><p>We curate a focused selection of residential and commercial opportunities across Pune, Mumbai and Dubai, with verified information to support a better decision.</p><Link className="rd-link-underline" to="/services">How we help</Link></div><ClipRevealImage src={featured[2]?.gallery?.[1]?.src || featured[2]?.image || IMG.living} alt="Premium interior detail" direction="right" /></div></section>
    <section className="rd-services"><div className="wrap"><div className="rd-section-head"><div><span className="rd-label rd-gold">Our services</span><h2 className="rd-h2">Guidance that moves at the pace of the decision.</h2></div><Link className="rd-link-underline" to="/services">View services</Link></div><div className="rd-service-list">{SERVICES.slice(0, 6).map(([title, copy], i) => <Link to="/services" key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{copy}</p><i>↗</i></Link>)}</div></div></section>
    <section className="rd-dark"><div className="wrap"><div className="rd-dark-heading"><span className="rd-label rd-gold">Why Nobelcrest</span><h2 className="rd-h2">A relationship-led advisory, designed around better decisions.</h2></div><div className="rd-reasons">{[['01', 'Context first', 'We begin with the purpose and priorities behind the requirement.'], ['02', 'Verified detail', 'Property information is checked against supplied sources.'], ['03', 'Cross-market perspective', 'Experience across India and the UAE supports clearer conversations.'], ['04', 'One professional connection', 'From enquiry to next steps, communication stays structured and personal.']].map(([n, title, copy]) => <Reveal key={n}><span>{n}</span><h3>{title}</h3><p>{copy}</p></Reveal>)}</div></div></section>
    <section className="rd-team"><div className="wrap"><div className="rd-section-head"><div><span className="rd-label rd-gold">The people behind the conversation</span><h2 className="rd-h2">Experience, with a human point of view.</h2></div><Link className="rd-link-underline" to="/about-us">Meet the team</Link></div><div className="rd-team-grid">{LEADERS.map((person, i) => <Reveal key={person.name}>{person.photo ? <div className="rd-team-photo"><img src={person.photo} alt={person.name} loading="eager" decoding="async" /></div> : <div className="rd-initials">{person.name.split(' ').map((v) => v[0]).slice(0, 2).join('')}</div>}<span className="rd-label rd-gold">0{i + 1} · {person.role}</span><h3>{person.name}</h3><p>{person.experience}</p></Reveal>)}</div></div></section>
    <section className="rd-contact" id="enquire"><div className="wrap rd-contact-grid"><div><span className="rd-label rd-gold">Start a conversation</span><h2 className="rd-h2">Tell us what you are looking for.</h2><p>Share the market, property type and purpose you have in mind. We will help you understand the next step.</p><a className="rd-contact-link" href="tel:9860834200">+91 98608 34200</a><a className="rd-contact-link" href="mailto:contact@nobelcrestproperties.com">contact@nobelcrestproperties.com</a></div><InlineEnquiryForm /></div></section>
  </>
}
