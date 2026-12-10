import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Cta from '../components/Cta'
import Reveal from '../components/Reveal'
import { IMG } from '../data/images'
import useTitle from '../hooks/useTitle'

const PROPERTY_CATEGORIES = [
  {
    number: '01',
    title: 'Commercial',
    text: 'Offices, retail spaces, shops, showrooms and commercial requirements shaped around location, use, access and business priorities.',
    image: IMG.office,
    to: '/projects/commercial',
  },
  {
    number: '02',
    title: 'Residential',
    text: 'Homes, flats and residences considered around lifestyle, location, configuration, budget and long-term priorities.',
    image: IMG.home2,
    to: '/projects/residential',
  },
]

const FORMAT_CATEGORIES = [
  {
    number: '03',
    title: 'Flats',
    text: 'Verified 1, 2, 3, 4 & 5 BHK apartments across established and emerging residential corridors.',
    image: IMG.home,
    to: '/projects/flats',
  },
  {
    number: '04',
    title: 'Shops',
    text: 'High-street, neighbourhood and podium retail shop units selected for visibility and footfall.',
    image: IMG.retail,
    to: '/projects/shops',
  },
  {
    number: '05',
    title: 'Showrooms',
    text: 'Main-road flagship showroom spaces with strong frontage, display scale and customer access.',
    image: IMG.mall,
    to: '/projects/showrooms',
  },
]

const ADVISORY_VERTICALS = [
  {
    number: '06',
    title: 'JV (Joint Venture)',
    text: 'Structured joint venture alignment for landowners, developers and strategic real estate partners.',
    image: IMG.glass,
    to: '/projects/jv',
  },
  {
    number: '07',
    title: 'Land – (Residential / Commercial)',
    text: 'Residential plots, commercial land parcels and strategic land acquisitions with verified fundamentals.',
    image: IMG.house,
    to: '/projects/land',
  },
  {
    number: '08',
    title: 'Development',
    text: 'Residential, commercial and redevelopment project advisory from concept positioning to delivery.',
    image: IMG.work,
    to: '/projects/development',
  },
  {
    number: '09',
    title: 'Interior',
    text: 'Residential and commercial interior design, space planning and turnkey fit-out coordination.',
    image: IMG.apt,
    to: '/projects/interior',
  },
  {
    number: '10',
    title: 'Travel',
    text: 'Curated travel and site-visit coordination for outstation, NRI and international clients.',
    image: IMG.lobby,
    to: '/projects/travel',
  },
  {
    number: '11',
    title: 'Education Consulting (Healthcare Industry)',
    subtitle: 'National & International',
    text: 'National and international healthcare education consulting, institutional advisory and campus support.',
    image: IMG.work2,
    to: '/projects/education-consulting',
  },
]

const REQUIREMENT_CATEGORIES = [
  {
    number: '12',
    title: 'For Sale',
    text: 'Guidance for buyers and owners across verified residential and commercial sale opportunities.',
    image: IMG.tower,
    to: '/projects/sale',
  },
  {
    number: '13',
    title: 'For Rent',
    text: 'Rental searches for homes and business spaces, organised around practical needs and timing.',
    image: IMG.living,
    to: '/projects/rent',
  },
  {
    number: '14',
    title: 'For Lease',
    text: 'Structured lease guidance for occupiers and owners, with attention to operational fit and terms.',
    image: IMG.work2,
    to: '/projects/lease',
  },
]

export default function Projects() {
  useTitle(
    'Properties & Projects in Pune, Mumbai & Dubai | Nobelcrest',
    'Explore residential and commercial property opportunities for sale, rent and lease across Pune, Mumbai and Dubai with Nobelcrest Properties.',
    [{
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${window.location.origin}/` },
        { '@type': 'ListItem', position: 2, name: 'Projects', item: `${window.location.origin}/projects` },
      ],
    }],
  )

  return <>
    <PageHero title="Explore Property with Greater Clarity" sub="Begin with the type of property you need or the transaction you have in mind across Pune, Mumbai and Dubai." img={IMG.home2} crumb="Projects" />

    <section className="projects-overview-intro"><div className="wrap projects-overview-heading">
      <div><span className="eyebrow">Our Property Portfolio</span><h2>Every requirement has a different starting point.</h2></div>
      <p>Nobelcrest brings residential and commercial property conversations into one considered portfolio. Explore by property type, or begin with whether you want to buy, rent or lease.</p>
    </div></section>

    <section className="project-type-section"><div className="wrap">
      <div className="project-section-label"><span>Explore by property type</span><b>01 — 02</b></div>
      <div className="project-type-grid">
        {PROPERTY_CATEGORIES.map((category) => <Reveal as={Link} to={category.to} className="project-overview-card project-overview-card-large" key={category.title}>
          <img src={category.image} alt={`${category.title} property`} loading="eager" decoding="async" />
          <span className="project-card-shade" />
          <span className="project-card-number">{category.number}</span>
          <div className="project-card-copy"><p>Property type</p><h3>{category.title}</h3><span>{category.text}</span><b>Explore {category.title} <i>↗</i></b></div>
        </Reveal>)}
      </div>
    </div></section>

    <section className="project-requirement-section"><div className="wrap">
      <div className="project-section-label"><span>Commercial &amp; unit formats</span><b>03 — 05</b></div>
      <div className="project-requirement-grid">
        {FORMAT_CATEGORIES.map((category) => <Reveal as={Link} to={category.to} className="project-overview-card" key={category.title}>
          <img src={category.image} alt={`${category.title} opportunities`} loading="lazy" decoding="async" />
          <span className="project-card-shade" />
          <span className="project-card-number">{category.number}</span>
          <div className="project-card-copy"><p>Commercial &amp; Unit Format</p><h3>{category.title}</h3><span>{category.text}</span><b>Explore {category.title} <i>↗</i></b></div>
        </Reveal>)}
      </div>
    </div></section>

    <section className="project-type-section project-verticals-section"><div className="wrap">
      <div className="project-section-label"><span>Land, development &amp; specialised verticals</span><b>06 — 11</b></div>
      <div className="project-requirement-grid project-verticals-grid">
        {ADVISORY_VERTICALS.map((category) => <Reveal as={Link} to={category.to} className="project-overview-card" key={category.title}>
          <img src={category.image} alt={category.title} loading="lazy" decoding="async" />
          <span className="project-card-shade" />
          <span className="project-card-number">{category.number}</span>
          <div className="project-card-copy"><p>{category.subtitle || 'Specialised Vertical'}</p><h3>{category.title}</h3><span>{category.text}</span><b>Explore vertical <i>↗</i></b></div>
        </Reveal>)}
      </div>
    </div></section>

    <section className="project-requirement-section"><div className="wrap">
      <div className="project-section-label"><span>Explore by requirement</span><b>12 — 14</b></div>
      <div className="project-requirement-grid">
        {REQUIREMENT_CATEGORIES.map((category) => <Reveal as={Link} to={category.to} className="project-overview-card" key={category.title}>
          <img src={category.image} alt={`${category.title} property opportunities`} loading="lazy" decoding="async" />
          <span className="project-card-shade" />
          <span className="project-card-number">{category.number}</span>
          <div className="project-card-copy"><p>Requirement</p><h3>{category.title}</h3><span>{category.text}</span><b>View opportunities <i>↗</i></b></div>
        </Reveal>)}
      </div>
    </div></section>

    <section className="projects-market-band"><div className="wrap projects-market-layout">
      <div><span className="eyebrow">Markets We Serve</span><h2>Local context across three important property markets.</h2></div>
      <div className="projects-market-list">
        <div><span>01</span><h3>Pune</h3><p>Homes, investments and business spaces across a fast-evolving urban market.</p></div>
        <div><span>02</span><h3>Mumbai</h3><p>Residential and commercial requirements across India’s leading property market.</p></div>
        <div><span>03</span><h3>Dubai</h3><p>Selected residential and commercial opportunities supported by UAE market experience.</p></div>
      </div>
    </div></section>

    <Cta title="Not Sure Where to Begin?" text="Tell us your preferred location, budget and purpose. We will help shape the right property conversation." />
  </>
}
