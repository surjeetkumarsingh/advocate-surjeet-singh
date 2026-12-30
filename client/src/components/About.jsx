import { Fragment, useRef } from 'react'
import office from '../assets/photos/office.webp'
import { advocate } from '../data/site.js'
import { ease, useScrollScene } from '../hooks/useScrollScene.js'

const measure = (r, vh) => (vh * 0.95 - r.top) / (vh * 0.83)
const paint = (p) => ({ '--s': ease(p) })

const words = 'I read every page before I advise you'.split(' ')
// The heading inks in word by word, as if it were being read.
const measureText = (r, vh) => (vh * 0.85 - r.top) / (vh * 0.45)
const paintText = (p) => ({ '--read': p * (words.length + 1) })

export default function About() {
  const heading = useRef(null)
  const photo = useRef(null)
  useScrollScene(heading, measureText, paintText)
  useScrollScene(photo, measure, paint)

  return (
    <section className="about" id="about">
      <div className="text">
        <h2 ref={heading}>
          {words.map((word, i) => (
            <Fragment key={i}>{i > 0 && ' '}<span className="ink" style={{ '--i': i }}>{word}</span></Fragment>
          ))}
        </h2>
        <p>I practise criminal and civil law. Each client’s circumstances are different, so I take time to understand yours before deciding how to protect your rights and interests.</p>
        <p>I stay with the matter from the first evaluation through to its resolution, on paper and in the courtroom.</p>
      </div>
      <div className="slant" ref={photo}>
        <img src={office} alt={`${advocate.name} at his desk in coat and bands, among his law books`} />
      </div>
    </section>
  )
}
