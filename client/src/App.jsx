import { useEffect, useRef, useState } from 'react'
import About from './components/About.jsx'
import CallBar from './components/CallBar.jsx'
import CaseFile from './components/CaseFile.jsx'
import Contact from './components/Contact.jsx'
import Experience from './components/Experience.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Notice from './components/Notice.jsx'
import Services from './components/Services.jsx'
import Steps from './components/Steps.jsx'
import { caseTypes } from './data/site.js'

export default function App() {
  const notice = useRef(null)
  const [caseType, setCaseType] = useState(caseTypes[0])
  const [pastOpening, setPastOpening] = useState(false)
  const [atContact, setAtContact] = useState(false)

  useEffect(() => {
    const watch = (id, set) => {
      const io = new IntersectionObserver(([e]) => set(e.isIntersecting), {
        // Anything already scrolled past still counts, even after a long jump.
        rootMargin: '1000000px 0px -30% 0px',
      })
      io.observe(document.getElementById(id))
      return io
    }
    const observers = [watch('about', setPastOpening), watch('contact', setAtContact)]
    return () => observers.forEach((io) => io.disconnect())
  }, [])

  return (
    <>
      <Notice ref={notice} />
      <Header solid={pastOpening} />
      <main>
        <CaseFile />
        <About />
        <Services onAsk={setCaseType} />
        <Experience />
        <Steps />
        <Contact caseType={caseType} onCaseType={setCaseType} />
      </main>
      <Footer onReadNotice={() => notice.current.showModal()} />
      <CallBar visible={pastOpening && !atContact} />
    </>
  )
}
