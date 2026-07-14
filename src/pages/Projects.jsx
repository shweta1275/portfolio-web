import { useRef } from 'react'
import Sidebar from '../components/Sidebar'
import HudFooter from '../components/HudFooter'
import Envelope from '../components/Envelope'
import useReveal from '../hooks/useReveal'
import './Gallery.css'

const projects = [
  {
    title: 'Ledger',
    subtitle: 'Retrieval-Based Document QA System with Knowledge Representation',
    tagline: 'Turn quiet PDFs into conversations.',
    level: 'Completed',
    barLabel: 'Progress',
    progress: 100,
    tech: ['LangChain', 'Gemini', 'FAISS', 'Knowledge Graphs'],
    blurb:
      'Ledger reads your document, breaks it into useful pieces, and lets you ask questions like the file finally learned how to talk back. A PDF copilot with tunable retrieval (chunk size, overlap, chunks-to-retrieve), source-chunk inspection, and a chat-with-your-PDF workspace. Started as basic RAG with LangChain and Gemini embeddings, then moved to semantic chunking with knowledge-graph-based representation — cutting hallucinations by 12% and improving interpretability of retrieval outputs.',
    repo: 'https://github.com/shweta1275',
  },
  {
    title: 'CredDefer',
    subtitle: 'SmartLend — Hybrid ML + CBES underwriting platform',
    tagline: 'Reliable. Explainable. Uncertainty-aware.',
    level: 'In progress',
    barLabel: 'Progress',
    progress: 72,
    tech: ['Ensemble ML', 'SHAP', 'CBES', 'HITL'],
    blurb:
      'An underwriting console for regulated lenders that pairs an ML risk score with a rules-based CBES rubric, so every recommendation ships with a confidence score and full SHAP reasoning instead of a black-box verdict. Built an uncertainty-aware credit risk system using ensemble models (bagging + boosting), an 11% reduction in high-risk misclassifications, and a Human-in-the-Loop deferral framework that routes low-confidence predictions to human review — improving decision reliability by 23%.',
    repo: 'https://github.com/shweta1275',
  },
  {
    title: 'DayCheck',
    subtitle: 'Browser extension · focus tracker',
    tagline: 'The unserious project that keeps me honest.',
    level: 'Side project',
    barLabel: 'Progress',
    progress: 40,
    sideProject: true,
    tech: ['JavaScript', 'Chrome APIs'],
    blurb:
      'A daily focus-score browser extension that quietly tracks which sites I actually spend time on and sorts them into Productive / Timepass / Neutral. Built it mostly to catch myself doom-scrolling — and yes, it has receipts: it once logged a 9-minute "cb350 cherry red" Google search in the neutral column. Everything stays local on-device, no data leaves the browser.',
    repo: 'https://github.com/shweta1275',
  },
]

export default function Projects() {
  const scopeRef = useRef(null)
  useReveal(scopeRef)

  return (
    <main className="projects-page" ref={scopeRef}>
      <Sidebar />
      <div className="page-main">
        <header className="page-header surface-glass reveal">
          <h1>Projects</h1>
          <p>
            AI/ML systems that know when they might be wrong — and one unserious extension that keeps me honest.
          </p>
        </header>

        <div className="artifact-grid">
          {projects.map((p) => (
            <article className="artifact-card surface-card reveal" key={p.title}>
              <div className="artifact-head">
                <span className="artifact-level label-mono">{p.level}</span>
              </div>
              <h3 className="artifact-title">{p.title}</h3>
              <p className="artifact-subtitle label-mono">{p.subtitle}</p>
              <p className="artifact-tagline">"{p.tagline}"</p>
              <p className="artifact-blurb">{p.blurb}</p>
              <div className="chip-row">
                {p.tech.map((t) => (
                  <span className="chip label-mono" key={t}>{t}</span>
                ))}
              </div>
              <div className="artifact-bar">
                <div className="bar-head">
                  <span className="label-mono">{p.barLabel}</span>
                  <span className="label-mono bar-pct">{p.progress}%</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${p.progress}%` }} />
                </div>
              </div>
              <a className="repo-link label-mono" href={p.repo} target="_blank" rel="noreferrer">
                View source →
              </a>
            </article>
          ))}
        </div>

        <Envelope style={{ position: 'absolute', top: '3rem', right: '2rem' }} />
        <HudFooter />
      </div>
    </main>
  )
}
