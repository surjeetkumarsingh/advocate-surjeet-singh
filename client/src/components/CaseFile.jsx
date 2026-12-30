import { Fragment, useRef } from 'react'
import portrait from '../assets/photos/portrait.webp'
import { advocate } from '../data/site.js'
import { ease, part, useScrollScene } from '../hooks/useScrollScene.js'
import Icon from './Icon.jsx'

const measure = (r, vh) => -r.top / Math.max(1, r.height - vh)
// The file rises, the bow unties, the tape is pulled away, the cover turns.
const paint = (p) => ({
  '--rise': ease(part(p, 0, 0.3)),
  '--untie': ease(part(p, 0.14, 0.32)),
  '--pull': ease(part(p, 0.28, 0.4)),
  '--turn': ease(part(p, 0.4, 0.84)),
})

export default function CaseFile() {
  const ref = useRef(null)
  useScrollScene(ref, measure, paint)

  return (
    <section className="open" id="home" ref={ref}>
      <div className="stage">
        <h1 className="name">
          {advocate.name.split(' ').map((word, i) => (
            <Fragment key={word}>{i > 0 && ' '}<span>{word}</span></Fragment>
          ))}
        </h1>
        <div className="file">
          <div className="under" />
          <div className="under" />
          <div className="sheet">
            <div className="face-m"><img src={portrait} alt="" /></div>
            <h2>Bring your papers. We start from there.</h2>
            <p>I am an advocate in Gaya, Bihar. I take criminal and civil matters from the first reading of the file to the final hearing.</p>
            <div className="row">
              <a className="btn" href="#contact">Schedule a consultation</a>
              <a className="btn line" href={advocate.phone.href}><Icon name="phone" />Call {advocate.phone.label}</a>
            </div>
          </div>
          <div className="cover">
            <div className="face front">
              <div className="label">
                <dl>
                  <dt>Advocate</dt><dd>{advocate.name}</dd>
                  <dt>Practice</dt><dd>{advocate.practice}</dd>
                  <dt>Place</dt><dd>{advocate.place}</dd>
                </dl>
              </div>
            </div>
            <div className="face back">
              <img src={portrait} alt={`Advocate ${advocate.name} in black coat and white bands`} />
            </div>
          </div>
          <div className="tape" aria-hidden="true">
            <i className="band h" />
            <i className="band v" />
            <svg className="bow" viewBox="0 0 100 80">
              <path pathLength="1" d="M34 78C40 64 46 48 50 34C34 6 6 4 8 22C10 38 34 40 50 34C66 40 90 38 92 22C94 4 66 6 50 34C54 48 62 62 70 74" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
