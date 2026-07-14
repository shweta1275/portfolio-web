import { useRef } from 'react'
import Envelope from '../components/Envelope'
import Sidebar from '../components/Sidebar'
import ContactButton from '../components/ContactCard'
import HudFooter from '../components/HudFooter'
import useReveal from '../hooks/useReveal'
import './About.css'

const skillGroups = [
  { label: 'Languages', items: ['Python', 'C/C++', 'Java', 'SQL', 'JavaScript', 'HTML/CSS', 'R'] },
  { label: 'Frameworks', items: ['React', 'PyTorch', 'Node.js', 'Flask', 'FastAPI', 'LangChain', 'TensorFlow', 'Hugging Face Transformers'] },
  { label: 'Tools', items: ['Git', 'VS Code', 'FAISS', 'Scikit-learn', 'Pandas'] },
  { label: 'Focus areas', items: ['Uncertainty Quantification', 'Interpretability / XAI', 'Human-in-the-Loop Systems', 'LLM Alignment', 'RAG'] },
]

const competencies = [
  { label: 'Python & ML Systems', pct: 90 },
  { label: 'RAG / Retrieval Pipelines', pct: 85 },
  { label: 'Uncertainty Quantification', pct: 80 },
  { label: 'Full-Stack (React / APIs)', pct: 70 },
]

const sideQuests = [
  { label: 'Ladakh road trip — planning', pct: 20 },
  { label: 'Honda CB350 fund', pct: 60 },
  { label: 'Asian food mastery', pct: 95 },
  { label: 'Snow sightings so far', pct: 0 },
]

export default function About() {
  const scopeRef = useRef(null)
  useReveal(scopeRef)

  return (
    <main className="profile-page" ref={scopeRef}>
      <Sidebar />
      <div className="page-main">
        <header className="page-header surface-glass reveal">
          <h1>About Me</h1>
          <p>The person behind the projects.</p>
        </header>

        <div className="profile-grid">
          <section className="panel surface-card dossier reveal">
            <span className="chip label-mono">Professional Profile</span>
            <h2 className="dossier-name">Shweta Karandikar</h2>
            <p className="dossier-role label-mono">CS undergrad · Honours in Data Science &amp; Analytics</p>

            <p className="section-label label-mono">Current &amp; Past</p>
            <div className="image-row">
              <figure className="image-card">
                <img src="/photos/mumbai.jpeg" alt="Mumbai" />
                <figcaption className="chip label-mono">Mumbai — home</figcaption>
              </figure>
              <figure className="image-card">
                <img src="/photos/singapore.jpeg" alt="Singapore" />
                <figcaption className="chip label-mono">Singapore — lived here</figcaption>
              </figure>
            </div>

            <p className="dossier-bio">
              I'm a Computer Science undergrad at K.J. Somaiya College of Engineering, pursuing Honours in
              Data Science and Analytics. Somewhere along the way I got hooked on a very specific question:
              how do you get an AI system to know when it might be wrong? That's the thread running through
              most of what I build — retrieval pipelines that don't hallucinate, models that flag their own
              uncertainty instead of guessing confidently, and human-in-the-loop systems that know when to
              hand a decision back to a person. Outside of that, I'm probably planning a trip somewhere warm
              or thinking about motorcycles I don't own yet.
            </p>

            <p className="section-label label-mono">Skills</p>
            {skillGroups.map((g) => (
              <div className="loadout-group" key={g.label}>
                <p className="loadout-label label-mono">{g.label}</p>
                <div className="chip-row">
                  {g.items.map((item) => (
                    <span className="chip label-mono" key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
            <Envelope style={{ position: 'absolute', top: '1.2rem', right: '1.2rem' }} />
          </section>

          <aside className="profile-side">
            <section className="panel surface-card reveal">
              <h2 className="panel-title">Core Competencies</h2>
              {competencies.map((c) => (
                <div className="bar-row" key={c.label}>
                  <div className="bar-head">
                    <span className="label-mono">{c.label}</span>
                    <span className="label-mono bar-pct">{c.pct}%</span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${c.pct}%` }} />
                  </div>
                </div>
              ))}
            </section>

            <section className="panel surface-card reveal">
              <h2 className="panel-title">Off the Clock</h2>
              {sideQuests.map((q) => (
                <div className="bar-row" key={q.label}>
                  <div className="bar-head">
                    <span className="label-mono">{q.label}</span>
                    <span className="label-mono bar-pct">{q.pct}%</span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${q.pct}%` }} />
                  </div>
                </div>
              ))}
              <Envelope style={{ position: 'absolute', bottom: '1rem', right: '1rem' }} />
            </section>
          </aside>
        </div>

        <section className="panel surface-card reveal">
          <h2 className="panel-title">Dream Board</h2>
          <div className="image-row dream-row">
            <figure className="image-card">
              <img src="/photos/dreamlife.jpg" alt="Dream life by the water" />
              <figcaption className="chip label-mono">Where I'd rather be — warm, coastal, zero snow</figcaption>
            </figure>
            <figure className="image-card">
              <img src="/photos/bikeey.jpeg" alt="Honda CB350" />
              <figcaption className="chip label-mono">The dream — Honda CB350, all the way to Ladakh</figcaption>
            </figure>
            <figure className="image-card">
              <img src="/photos/meinmyfavplace.jpg" alt="Shweta in her favourite place" />
              <figcaption className="chip label-mono">Me, in my favourite place</figcaption>
            </figure>
          </div>
          <div className="image-row dream-row">
            <figure className="image-card">
              <img src="/photos/paris.jpeg" alt="Paris" />
              <figcaption className="chip label-mono">Dream destination — Paris</figcaption>
            </figure>
            <figure className="image-card">
              <img src="/photos/newyorkposter.jpeg" alt="New York" />
              <figcaption className="chip label-mono">Dream destination — New York</figcaption>
            </figure>
          </div>
        </section>

        <div className="action-row reveal">
          <a className="action-tile surface-glass label-mono" href="https://github.com/shweta1275" target="_blank" rel="noreferrer">GitHub</a>
          <a className="action-tile surface-glass label-mono" href="https://linkedin.com/in/shweta-karandikar-a7b9aa299" target="_blank" rel="noreferrer">LinkedIn</a>
          <ContactButton className="btn-primary action-cta" label="Get in touch" />
        </div>

        <HudFooter />
      </div>
    </main>
  )
}
