import { Link } from 'react-router-dom'
import PageHero from './PageHero'
import Reveal from './Reveal'
import RevealImage from './RevealImage'
import Cta from './Cta'
import { PROJECTS } from '../data/config'
import { ALL_PROJECT_LINKS } from '../data/site'
import useTitle from '../hooks/useTitle'

export default function ProjectCategoryPage({ config }) {
  const items = PROJECTS.filter(config.filter)
  useTitle(config.seoTitle, config.metaDescription, [{
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${window.location.origin}/` },
      { '@type': 'ListItem', position: 2, name: 'Projects', item: `${window.location.origin}/projects` },
      { '@type': 'ListItem', position: 3, name: config.label, item: window.location.href },
    ],
  }], { noindex: items.length === 0 })

  return <>
    <PageHero title={config.h1} sub={config.heroText} img={config.image} crumb={`Projects / ${config.label}`} backTo="/projects" backLabel="← All Projects" />
    <div className="project-category-strip"><div className="wrap filter-links">{ALL_PROJECT_LINKS.map((item) => <Link key={item.to} to={item.to} className={item.to === `/projects/${config.slug}` ? 'active' : undefined}>{item.label}</Link>)}</div></div>
    <section><div className="wrap editorial-split">
      <Reveal><span className="eyebrow">{config.eyebrow}</span><h2>{config.introTitle}</h2></Reveal>
      <Reveal><p className="lead">{config.introLead}</p><p>{config.introBody}</p>{config.subcategories?.length > 0 && <div className="category-sublinks"><span className="eyebrow">Explore Commercial Formats</span><div className="filter-links">{config.subcategories.map((sub) => <Link key={sub.to} to={sub.to}>{sub.label} ↗</Link>)}</div></div>}<Link className="text-link" to={`/contact-us?category=${config.slug}`}>Discuss Your Requirement</Link></Reveal>
    </div></section>

    <section className="cream"><div className="wrap"><div className="section-head"><span className="eyebrow">How We Can Help</span><h2>{config.helpTitle}</h2></div><div className="category-points">{config.points.map(([title, text], index) => <Reveal key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></Reveal>)}</div></div></section>

    <section><div className="wrap"><div className="category-market"><div><span className="eyebrow">Current Market Focus</span><h2>Pune, Mumbai and Dubai.</h2></div><p>{config.marketText}</p></div>{items.length > 0 ? <div className="cards">{items.map((project, index) => <Reveal as="article" className="card" style={{ transitionDelay: `${(index % 3) * 40}ms` }} key={project.slug}><RevealImage src={project.image} alt={project.imageAlt} loading={index < 3 ? 'eager' : 'lazy'} delay={(index % 3) * 0.03} /><div className="b"><p className="eyebrow">{project.city} · {project.requirement}</p><h3>{project.name}</h3><p>{project.description}</p>{project.reraNumber && <p className="card-rera">MahaRERA: {project.reraNumber}</p>}<Link className="text-link" to={`/projects/${config.slug}/${project.slug}`}>View Details</Link></div></Reveal>)}</div> : <div className="inventory-empty"><span className="crest-symbol"><img src="/favicon.png" alt="Nobelcrest" /></span><p className="eyebrow">Verified inventory only</p><h3>{config.emptyTitle}</h3><p>{config.emptyText}</p><Link className="btn" to={`/contact-us?category=${config.slug}`}>Tell Us What You Are Looking For</Link></div>}</div></section>

    <section className="dark-section"><div className="wrap category-guidance"><div><span className="eyebrow">Before You Decide</span><h2>{config.guidanceTitle}</h2></div><ul className="check-list">{config.guidance.map((item) => <li key={item}>{item}</li>)}</ul></div></section>
    <Cta title={config.ctaTitle} text={config.ctaText} />
  </>
}
