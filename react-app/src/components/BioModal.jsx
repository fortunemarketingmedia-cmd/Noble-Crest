import { useEffect } from 'react'

export default function BioModal({ person, onClose }) {
  useEffect(() => {
    if (!person) return undefined
    const onKey = (event) => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [person, onClose])

  if (!person) return null
  const initials = person.name.split(' ').map((part) => part[0]).slice(0, 2).join('')
  const paragraphs = person.bio?.length ? person.bio : [person.copy]

  return <div className="modal open bio-modal" role="dialog" aria-modal="true" aria-labelledby="bio-title" onClick={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <div className="box bio-box">
      <button className="x" onClick={onClose} aria-label="Close bio">×</button>
      <div className="bio-avatar">{person.photo ? <img src={person.photo} alt={person.name} /> : <span>{initials}</span>}</div>
      <p className="role">{person.role}</p>
      <h3 id="bio-title">{person.name}</h3>
      {person.experience && <p className="experience">{person.experience}</p>}
      <div className="bio-copy">{paragraphs.map((para) => <p key={para}>{para}</p>)}</div>
      {person.associations && <><h4>{person.associations.label}</h4><ul className="bio-associations">{person.associations.items.map((item) => <li key={item}>{item}</li>)}</ul></>}
    </div>
  </div>
}
