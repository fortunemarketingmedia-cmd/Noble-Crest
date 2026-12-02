import { Link } from 'react-router-dom'

export default function PageHero({ title, sub, img, crumb, backTo, backLabel = '← Back' }) {
  return (
    <div className="pagehero" style={{ backgroundImage: `url(${img})` }}>
      <div className="wrap">
        {backTo && <Link className="back-link" to={backTo}>{backLabel}</Link>}
        <div className="crumb"><Link to="/">Home</Link> / {crumb}</div>
        <h1>{title}</h1>
        <p>{sub}</p>
      </div>
    </div>
  )
}
