import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PROJECTS } from '../data/config'
import PageHero from '../components/PageHero'
import Cta from '../components/Cta'
import Reveal from '../components/Reveal'
import RevealImage from '../components/RevealImage'
import useTitle from '../hooks/useTitle'

export default function ProjectDetail() {
  const { category, slug } = useParams()
  const videoRef = useRef(null)
  const [warmedSlug, setWarmedSlug] = useState(null)
  const warmVideos = warmedSlug === slug
  const project = PROJECTS.find(
    (item) =>
      item.slug === slug &&
      (item.propertyType === category || item.requirement === category || item.categories?.includes(category)),
  )

  useEffect(() => {
    const el = videoRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return undefined
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setWarmedSlug(slug); observer.disconnect() } },
      { rootMargin: '800px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [slug])
  const schemas = project ? [{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${window.location.origin}/` }, { '@type': 'ListItem', position: 2, name: 'Projects', item: `${window.location.origin}/projects` }, { '@type': 'ListItem', position: 3, name: project.name, item: window.location.href }] }] : []
  useTitle(project ? `${project.name} in ${project.location} | ${project.propertyType} | Nobelcrest` : 'Property Not Published | Nobelcrest', project ? project.description : 'This property is not currently published with verified information.', schemas, { noindex: !project })
  if (!project) return <div className="not-found"><div><span className="crest-symbol"><img src="/favicon.png" alt="Nobelcrest" /></span><p className="eyebrow">Verified properties only</p><h1>This property is not currently published.</h1><p>Property pages become available only after the project name, location, specifications, availability, media and regulatory information have been verified.</p><div className="actions"><Link className="btn" to="/projects">Browse Opportunities</Link><Link className="btn line" to="/contact-us">Discuss Your Requirement</Link></div></div></div>
  return <>
    <PageHero title={`${project.name}, ${project.location}`} sub={project.description} img={project.heroImage} crumb={`Projects / ${project.name}`} backTo={`/projects/${category}`} />
    <section><div className="wrap project-detail"><div><span className="eyebrow">Property Overview</span><h2>{project.overviewTitle || 'Key property information'}</h2><p>{project.overview}</p>{project.features?.length > 0 && <><h3>Features &amp; Amenities</h3><ul className="check-list light-list">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></>}</div><aside><h3>Verified Facts</h3><dl>{Object.entries(project.facts || {}).map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>{project.reraNumber && <div className="rera-block"><p className="rera-number"><span>MahaRERA No.</span>{project.reraNumber}</p>{project.reraQr && <img className="rera-qr" src={project.reraQr} alt={`MahaRERA QR code for ${project.name}`} loading="lazy" />}</div>}<Link className="btn" to={`/contact-us?property=${encodeURIComponent(project.name)}`}>Enquire About This Property</Link></aside></div></section>

    {project.pricingTable?.length > 0 && <section className="cream"><div className="wrap"><div className="section-head"><span className="eyebrow">Configurations &amp; Pricing</span><h2>Available configurations at {project.name}</h2></div><div className="pricing-table-wrap"><table className="pricing-table"><thead><tr><th>Configuration</th><th>Area</th><th>Price</th></tr></thead><tbody>{project.pricingTable.map((row) => <tr key={`${row.config}-${row.area}`}><td>{row.config}</td><td>{row.area}</td><td>{row.price}</td></tr>)}</tbody></table></div></div></section>}

    {project.amenitiesList?.length > 0 && <section><div className="wrap"><div className="section-head"><span className="eyebrow">Amenities</span><h2>Amenities at {project.name}</h2></div><ul className="amenities-grid check-list light-list">{project.amenitiesList.map((item) => <li key={item}>{item}</li>)}</ul></div></section>}

    {project.specifications?.length > 0 && <section className="cream"><div className="wrap"><div className="section-head"><span className="eyebrow">Specifications</span><h2>Build specifications</h2></div><ul className="specs-list">{project.specifications.map((item) => <li key={item}>{item}</li>)}</ul></div></section>}

    {project.mapLink && <section><div className="wrap"><div className="section-head"><span className="eyebrow">Location</span><h2>{project.location}</h2></div><a className="text-link" href={project.mapLink} target="_blank" rel="noopener noreferrer">View on Google Maps</a></div></section>}

    {project.gallery?.length > 0 && <section className="cream"><div className="wrap"><div className="section-head"><span className="eyebrow">Gallery</span><h2>A closer look at {project.name}</h2></div><div className="gallery-grid">{project.gallery.map((item, index) => <Reveal key={item.src} className="gallery-item" style={{ transitionDelay: `${(index % 3) * 40}ms` }}><RevealImage src={item.src} alt={item.alt} loading={index < 6 ? 'eager' : 'lazy'} delay={(index % 3) * 0.03} /></Reveal>)}</div></div></section>}

    {project.videos?.length > 0 && <section ref={videoRef}><div className="wrap"><div className="section-head"><span className="eyebrow">Video</span><h2>See {project.name} in motion</h2></div><div className="video-grid">{project.videos.map((item) => <div className="video-card" key={item.src}><video controls preload={warmVideos ? 'auto' : 'metadata'} poster={item.poster} playsInline><source src={item.src} type="video/mp4" /></video></div>)}</div></div></section>}

    {project.floorPlans?.length > 0 && <section className="cream"><div className="wrap"><div className="section-head"><span className="eyebrow">Downloads</span><h2>Floor plans &amp; brochures</h2></div><ul className="download-list">{project.floorPlans.map((item) => <li key={item.file}><a href={item.file} download>{item.label}<span>Download ↓</span></a></li>)}</ul></div></section>}

    <Cta title="Would You Like to Discuss This Property?" text="Share your requirement and the Nobelcrest team can coordinate the next conversation." />
  </>
}
