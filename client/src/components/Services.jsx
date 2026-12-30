import { useRef } from 'react'
import { services } from '../data/site.js'
import { prefersReducedMotion } from '../hooks/useScrollScene.js'

const HEADER = 68

export default function Services({ onAsk }) {
  const box = useRef(null)

  // Dividers are sticky, so an anchor cannot find them: add up the ones before.
  const pullOut = (e, index) => {
    e.preventDefault()
    const before = [...box.current.children].slice(0, index).reduce((sum, el) => sum + el.offsetHeight, 0)
    scrollTo({
      top: box.current.getBoundingClientRect().top + scrollY + before - HEADER,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    })
  }

  return (
    <section className="services" id="services">
      <div className="head"><h2>What I can help with</h2></div>
      <div className="dividers" id="dividers" ref={box}>
        {services.map((s, i) => (
          <article key={s.tab} className={`divider${s.ink === '#fff' ? ' dark' : ''}`} style={{ '--i': i, '--c': s.colour, '--t': s.ink }}>
            <a className="tab" href="#services" onClick={(e) => pullOut(e, i)}>{s.tab}</a>
            <div className={`sec${s.items.length > 6 ? ' many' : ''}`}>
              <h3>{s.title}</h3>
              <div>
                <p>{s.text}</p>
                <a className="btn line" href="#contact" onClick={() => onAsk(s.caseType)}>{s.ask}</a>
              </div>
              <ul>{s.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
