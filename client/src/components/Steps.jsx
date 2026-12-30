import { useRef } from 'react'
import { steps } from '../data/site.js'
import { useScrollScene } from '../hooks/useScrollScene.js'

const measure = (r, vh) => (vh * 0.72 - r.top) / r.height
// Red tape runs down the list and ties each step in turn.
const paint = (p) => ({ '--thread': p * steps.length })

export default function Steps() {
  const list = useRef(null)
  useScrollScene(list, measure, paint)

  return (
    <section className="steps" id="steps">
      <h2>What happens after you call</h2>
      <ol ref={list}>
        {steps.map(([title, text], i) => (
          <li key={title} className="step" style={{ '--i': i }}>
            <details name="step" open={i === 0}>
              <summary>{title}</summary>
              <p>{text}</p>
            </details>
          </li>
        ))}
      </ol>
    </section>
  )
}
