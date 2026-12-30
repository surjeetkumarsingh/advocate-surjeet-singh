import { useState } from 'react'
import { advocate, caseTypes } from '../data/site.js'
import Icon from './Icon.jsx'

const checks = {
  name: (v) => (v ? '' : 'Enter your name.'),
  phone: (v) => (/^(?:\+?91|0)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, '')) ? '' : 'Enter a 10-digit mobile number.'),
  message: (v) => (v ? '' : 'Write a line or two about your matter.'),
}

function Field({ name, label, error, wide, as: Input = 'input', ...rest }) {
  return (
    <div className={`field${wide ? ' wide' : ''}`}>
      <label htmlFor={name}>{label}</label>
      <Input id={name} name={name} required aria-invalid={Boolean(error)} aria-describedby={error ? `${name}-error` : undefined} {...rest} />
      {error && <span className="error" id={`${name}-error`}>{error}</span>}
    </div>
  )
}

export default function Contact({ caseType, onCaseType }) {
  const [errors, setErrors] = useState({})

  // Once a field has shown an error, re-check it as the visitor types.
  const recheck = (e) => {
    const { name, value } = e.target
    if (errors[name]) setErrors({ ...errors, [name]: checks[name](value.trim()) })
  }

  const submit = (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    const found = Object.fromEntries(Object.entries(checks).map(([key, check]) => [key, check(data[key].trim())]))
    setErrors(found)
    const firstBad = Object.keys(found).find((key) => found[key])
    if (firstBad) {
      form.elements.namedItem(firstBad).focus()
      return
    }
    const text = `Name: ${data.name}\nPhone: ${data.phone}\nCase type: ${data.caseType}\n\n${data.message}`
    window.open(`https://wa.me/${advocate.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
  }

  return (
    <section className="contact" id="contact">
      <div>
        <h2>Talk to me about your case</h2>
        <a className="phone" href={advocate.phone.href}>{advocate.phone.label}</a>
        <dl>
          <dt>Second number</dt><dd><a href={advocate.phone2.href}>{advocate.phone2.label}</a></dd>
          <dt>Email</dt><dd><a href={`mailto:${advocate.email}`}>{advocate.email}</a></dd>
          <dt>Hours</dt><dd>{advocate.hours}</dd>
          <dt>Office</dt>
          <dd>{advocate.office}<br /><a href={advocate.map} target="_blank" rel="noopener">Get directions</a></dd>
        </dl>
      </div>
      <form onSubmit={submit} noValidate>
        <h3>Write to me on WhatsApp</h3>
        <Field name="name" label="Full name" autoComplete="name" error={errors.name} onChange={recheck} />
        <Field name="phone" label="Phone number" type="tel" autoComplete="tel" error={errors.phone} onChange={recheck} />
        <div className="field wide">
          <label htmlFor="caseType">Case type</label>
          <select id="caseType" name="caseType" value={caseType} onChange={(e) => onCaseType(e.target.value)}>
            {caseTypes.map((type) => <option key={type}>{type}</option>)}
          </select>
        </div>
        <Field as="textarea" wide name="message" label="What is it about?" error={errors.message} onChange={recheck} />
        <button className="btn wa wide" type="submit"><Icon name="whatsapp" />Continue in WhatsApp</button>
        <p className="note wide">This opens WhatsApp with your message written. Nothing is sent until you press send there.</p>
      </form>
    </section>
  )
}
