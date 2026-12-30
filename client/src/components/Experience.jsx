import { useRef } from 'react'
import room from '../assets/photos/record-room.webp'
import { advocate } from '../data/site.js'
import { useScrollScene } from '../hooks/useScrollScene.js'

const measure = (r, vh) => (vh * 0.55 - r.top) / (vh * 0.55)
const paint = (p) => ({ '--colour': p })

export default function Experience() {
  const ref = useRef(null)
  useScrollScene(ref, measure, paint)

  return (
    <section className="experience dark" id="experience" ref={ref}>
      <div className="tint">
        <img src={room} alt={`${advocate.name} in front of shelves of case files`} />
        <img className="mono" src={room} alt="" />
      </div>
      <div className="record">
        <h2>More than 15 years in practice</h2>
        <p className="big">Criminal and civil matters, in district courts and high courts.</p>
        <p className="big">Over 500 cases handled, from minor offences to complex litigation.</p>
      </div>
    </section>
  )
}
