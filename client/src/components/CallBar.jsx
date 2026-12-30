import { advocate } from '../data/site.js'
import Icon from './Icon.jsx'

/** Phones only: keeps calling one tap away. */
export default function CallBar({ visible }) {
  return (
    <div className={`reach dark${visible ? ' on' : ''}`}>
      <a className="btn" href={advocate.phone.href}><Icon name="phone" />Call</a>
      <a className="btn wa" href={`https://wa.me/${advocate.whatsapp}`} target="_blank" rel="noopener"><Icon name="whatsapp" />WhatsApp</a>
    </div>
  )
}
