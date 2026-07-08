import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { getRandomFact } from '../data/facts'
import './Envelope.css'

const NOTE_WIDTH = 250
const EDGE_MARGIN = 12

// Map-pin style "fun fact" marker. Every open pulls a fresh fact, never
// repeating the one currently shown. The note renders in a portal on <body>
// so panels/cards can never paint over it, and its position is clamped so it
// never spills past the viewport edges.
export default function Envelope({ style }) {
  const [open, setOpen] = useState(false)
  const [fact, setFact] = useState(null)
  const [pos, setPos] = useState({ top: 0, left: 0 })

  function handleOpen(e) {
    e.stopPropagation()
    if (!open) {
      const r = e.currentTarget.getBoundingClientRect()
      const half = Math.min(NOTE_WIDTH, window.innerWidth * 0.7) / 2
      const centerX = r.left + window.scrollX + r.width / 2
      const minX = window.scrollX + half + EDGE_MARGIN
      const maxX = window.scrollX + window.innerWidth - half - EDGE_MARGIN
      setPos({
        top: r.bottom + window.scrollY + 10,
        left: Math.min(Math.max(centerX, minX), maxX),
      })
      setFact(getRandomFact(fact?.index))
    }
    setOpen((o) => !o)
  }

  useEffect(() => {
    if (!open) return
    const close = () => setOpen(false)
    window.addEventListener('click', close)
    window.addEventListener('keydown', close)
    return () => {
      window.removeEventListener('click', close)
      window.removeEventListener('keydown', close)
    }
  }, [open])

  return (
    <div className="fact-pin-wrap" style={style}>
      <button
        className={`fact-pin ${open ? 'is-open' : ''}`}
        onClick={handleOpen}
        aria-label="reveal a fun fact about me"
        title="fun fact"
      >
        ✦
      </button>
      {open &&
        fact &&
        createPortal(
          <div
            className="fact-note"
            style={{ top: pos.top, left: pos.left }}
            onClick={() => setOpen(false)}
          >
            <p>{fact.text}</p>
          </div>,
          document.body
        )}
    </div>
  )
}
