import { useRef } from 'react'
import { Link } from 'react-router-dom'
import Envelope from '../components/Envelope'
import HudFooter from '../components/HudFooter'
import useReveal from '../hooks/useReveal'
import './Landing.css'

const hudCards = [
  {
    to: '/about',
    kicker: 'About',
    title: 'About Me',
    stat: 'CS student · Data Science & Analytics',
  },
  {
    to: '/projects',
    kicker: 'Projects',
    title: 'Project Gallery',
    stat: '3 projects, built with care',
  },
  {
    to: '/internships',
    kicker: 'Internships',
    title: 'Internships & Achievements',
    stat: '3 internships and counting',
  },
]

export default function Landing() {
  const scopeRef = useRef(null)
  useReveal(scopeRef)

  return (
    <main className="landing" ref={scopeRef}>
      <header className="landing-brand surface-glass reveal">
        <h1>Shweta Karandikar</h1>
        <p className="label-mono">CS student · AI/ML systems</p>
      </header>

      <div className="landing-stage">
        {hudCards.map((c) => (
          <Link to={c.to} key={c.to} className="hud-card surface-card reveal">
            <span className="hud-card-kicker label-mono">{c.kicker}</span>
            <span className="hud-card-title">{c.title}</span>
            <span className="hud-card-stat label-mono">{c.stat}</span>
          </Link>
        ))}

        <Envelope style={{ position: 'absolute', top: '10%', left: '10%' }} />
        <Envelope style={{ position: 'absolute', top: '55%', right: '8%' }} />
        <Envelope style={{ position: 'absolute', bottom: '4%', left: '22%' }} />
      </div>

      <div className="sector-card surface-card reveal">
        <p className="sector-kicker label-mono">Based in</p>
        <p className="sector-name">Mumbai, India</p>
        <p className="sector-coords label-mono">19.0760° N · 72.8777° E</p>
      </div>

      <div className="landing-footer surface-glass">
        <HudFooter />
      </div>
    </main>
  )
}
