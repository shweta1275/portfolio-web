import { useRef } from 'react'
import Sidebar from '../components/Sidebar'
import HudFooter from '../components/HudFooter'
import Envelope from '../components/Envelope'
import useReveal from '../hooks/useReveal'
import './Gallery.css'

const internships = [
  {
    company: 'PwC India',
    role: 'Intern/Trainee, Intelligent Business Transformation',
    dates: '1 June 2026 – 31 July 2026',
    status: 'Ongoing',
    progress: 35,
    logo: '/photos/pwc-seeklogo.png',
    blurb:
      'Learning about Salesforce Agentforce AI initiatives, supporting deployment of agentic workflows for clients. Gaining exposure to enterprise AI transformation, CRM systems, and intelligent automation.',
  },
  {
    company: 'CereLabs',
    role: 'Machine Learning Engineer Intern',
    dates: 'June 2025 – August 2025',
    status: 'Completed',
    progress: 100,
    logo: '/photos/cerelabs.svg',
    blurb:
      'Engineered RAG pipelines with semantic chunking and FAISS-based embedding search, reducing document retrieval latency by 12%. Built an LLM-powered document understanding system processing 100 unstructured documents per batch, cutting manual extraction time by 3 hours/week per analyst.',
  },
  {
    company: 'Saiket Systems',
    role: 'Software Intern',
    dates: 'May 2024 – June 2024',
    status: 'Completed',
    progress: 100,
    blurb:
      'Developed C/C++ terminal applications with a Visual Studio Code UI. Implemented modular C++ applications applying OOP design patterns and memory management.',
  },
]

const trophies = [
  { title: 'Faster retrieval', desc: 'Cut document retrieval latency by 12% at CereLabs' },
  { title: 'Safer risk calls', desc: '11% fewer high-risk misclassifications in CredDefer' },
  { title: 'Reliable decisions', desc: '23% better decision reliability with human-in-the-loop review' },
  { title: 'More coming soon', desc: 'This space is reserved.', locked: true },
]

const metrics = [
  { label: 'Internships completed', pct: 67, value: '2 of 3 · 1 ongoing' },
  { label: 'Documents parsed per batch', pct: 100, value: '100' },
  { label: 'Analyst hours saved weekly', pct: 60, value: '3 hrs' },
]

export default function Internships() {
  const scopeRef = useRef(null)
  useReveal(scopeRef)

  return (
    <main className="fame-page" ref={scopeRef}>
      <Sidebar />
      <div className="page-main">
        <header className="page-header surface-glass reveal">
          <h1>Internships &amp; Achievements</h1>
          <p>Where I've worked, what I shipped, and the wins along the way.</p>
        </header>

        <div className="fame-grid">
          <section className="fame-col">
            <h2 className="fame-col-title label-mono">Experience</h2>
            {internships.map((i) => (
              <article className="artifact-card surface-card reveal" key={i.company}>
                <div className="artifact-head">
                  <span className="artifact-level label-mono">{i.status}</span>
                  <span className="chip label-mono">{i.dates}</span>
                </div>
                {i.logo && <img className="org-logo" src={i.logo} alt={`${i.company} logo`} />}
                <h3 className="artifact-title">{i.company}</h3>
                <p className="artifact-subtitle label-mono">{i.role}</p>
                <p className="artifact-blurb">{i.blurb}</p>
                <div className="artifact-bar">
                  <div className="bar-head">
                    <span className="label-mono">Progress</span>
                    <span className="label-mono bar-pct">{i.progress}%</span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${i.progress}%` }} />
                  </div>
                </div>
              </article>
            ))}
          </section>

          <section className="fame-col">
            <h2 className="fame-col-title label-mono">Achievements</h2>
            {trophies.map((t) => (
              <article
                className={`trophy-tile surface-card reveal ${t.locked ? 'is-locked' : ''}`}
                key={t.title}
              >
                <span className="trophy-badge">{t.locked ? '?' : '★'}</span>
                <p className="trophy-title label-mono">{t.title}</p>
                <p className="trophy-desc">{t.desc}</p>
              </article>
            ))}
          </section>
        </div>

        <section className="panel surface-card reveal metrics-panel">
          <span className="chip label-mono">By the numbers</span>
          <h2 className="metrics-title">Progress so far</h2>
          <div className="metrics-grid">
            <div className="metrics-bars">
              {metrics.map((m) => (
                <div className="bar-row" key={m.label}>
                  <div className="bar-head">
                    <span className="label-mono">{m.label}</span>
                    <span className="label-mono bar-pct">{m.value}</span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${m.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <figure className="image-card metrics-image">
              <img src="/photos/skyline.jpeg" alt="City skyline" />
              <figcaption className="chip label-mono">Onwards</figcaption>
            </figure>
          </div>
        </section>

        <Envelope style={{ position: 'absolute', top: '3rem', right: '2rem' }} />
        <HudFooter />
      </div>
    </main>
  )
}
