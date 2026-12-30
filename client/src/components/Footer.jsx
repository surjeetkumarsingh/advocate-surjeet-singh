import { advocate } from '../data/site.js'

const year = new Date().getFullYear()

export default function Footer({ onReadNotice }) {
  return (
    <footer className="dark">
      <p>
        General information about the practice, not legal advice or an invitation to engage the advocate.{' '}
        <button type="button" onClick={onReadNotice}>Read the notice</button>
      </p>
      <p>© {year} {advocate.name}</p>
    </footer>
  )
}
