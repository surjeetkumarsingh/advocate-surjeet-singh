import { useEffect, useRef, useState } from 'react'
import { advocate } from '../data/site.js'
import Icon from './Icon.jsx'

const links = [
  ['#about', 'About'],
  ['#services', 'Services'],
  ['#experience', 'Experience'],
  ['#steps', 'How it works'],
  ['#contact', 'Contact'],
]

export default function Header({ solid }) {
  const [open, setOpen] = useState(false)
  const button = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      button.current.focus()
    }
    const wide = matchMedia('(min-width: 861px)')
    const close = () => setOpen(false)
    document.body.style.overflow = 'hidden'
    addEventListener('keydown', onKey)
    wide.addEventListener('change', close)
    return () => {
      document.body.style.overflow = ''
      removeEventListener('keydown', onKey)
      wide.removeEventListener('change', close)
    }
  }, [open])

  return (
    <header className={`top dark${solid ? ' solid' : ''}${open ? ' menu-open' : ''}`}>
      <a className="brand" href="#home" onClick={() => setOpen(false)}>{advocate.name}</a>
      <nav className="links" id="links" aria-label="Main">
        {links.map(([href, label]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <div className="menu-contact">
          <a className="btn" href={advocate.phone.href}><Icon name="phone" />Call</a>
          <a className="btn wa" href={`https://wa.me/${advocate.whatsapp}`} target="_blank" rel="noopener"><Icon name="whatsapp" />WhatsApp</a>
        </div>
      </nav>
      <a className="btn call" href={advocate.phone.href} aria-label={`Call ${advocate.phone.label}`}><Icon name="phone" />{advocate.phone.label}</a>
      <button ref={button} className="menu-btn" type="button" aria-expanded={open} aria-controls="links" onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'}
      </button>
    </header>
  )
}
