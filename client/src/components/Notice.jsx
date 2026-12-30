import { useEffect } from 'react'
import { advocate } from '../data/site.js'

const KEY = 'notice-agreed'
const hasAgreed = () => {
  try {
    return localStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}
const remember = () => {
  try {
    localStorage.setItem(KEY, '1')
  } catch {
    // Storage is blocked: the notice will simply be shown again next time.
  }
}

/** Bar Council notice, asked once per browser. */
export default function Notice({ ref }) {
  useEffect(() => {
    if (!hasAgreed() && !ref.current.open) ref.current.showModal()
  }, [ref])

  return (
    <dialog ref={ref} aria-labelledby="notice-title" onCancel={(e) => !hasAgreed() && e.preventDefault()}>
      <h2 id="notice-title">Before you continue</h2>
      <p>The Bar Council of India does not permit advocates to advertise or solicit work. By choosing “I agree” you confirm that:</p>
      <p>You are visiting this website on your own wish, to learn about Advocate {advocate.name} and his practice.</p>
      <p>The information here is general. It is not legal advice, and reading it does not make you a client.</p>
      <form method="dialog" onSubmit={remember}>
        <button className="btn">I agree</button>
      </form>
    </dialog>
  )
}
