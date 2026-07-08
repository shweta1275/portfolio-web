import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import './ContactCard.css'

const EMAIL = 'shweta.karandikar5@gmail.com'
const PHONE = '+91 •••••' // TODO: replace with Shweta's real number
const LINKEDIN = 'https://linkedin.com/in/shweta-karandikar-a7b9aa299'
const GITHUB = 'https://github.com/shweta1275'

const CARD_WIDTH = 300
const EDGE_MARGIN = 12

function fallbackCopy(value, done) {
  const ta = document.createElement('textarea')
  ta.value = value
  ta.style.position = 'fixed'
  ta.style.opacity = '0'
  document.body.appendChild(ta)
  ta.select()
  try {
    document.execCommand('copy')
    done()
  } finally {
    ta.remove()
  }
}

function CopyRow({ label, value }) {
  const [copied, setCopied] = useState(false)

  function copy(e) {
    e.stopPropagation()
    const done = () => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    }
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(value).then(done, () => fallbackCopy(value, done))
    } else {
      fallbackCopy(value, done)
    }
  }

  return (
    <div className="contact-row">
      <div>
        <p className="contact-row-label label-mono">{label}</p>
        <p className="contact-row-value">{value}</p>
      </div>
      <button className="contact-copy label-mono" onClick={copy}>
        {copied ? 'Copied!' : 'Copy'}
      </button>
    </div>
  )
}

// In-page contact popover — no mailto, nothing leaves the page.
// Same portal + viewport-clamp pattern as the Envelope fact-note.
export default function ContactButton({ className = 'btn-primary', label = 'Get in touch' }) {
  const [open, setOpen] = useState(false)
  const [pos, setPos] = useState({ top: 0, left: 0 })

  function handleToggle(e) {
    e.stopPropagation()
    if (!open) {
      const r = e.currentTarget.getBoundingClientRect()
      const half = Math.min(CARD_WIDTH, window.innerWidth * 0.9) / 2
      const centerX = r.left + window.scrollX + r.width / 2
      const minX = window.scrollX + half + EDGE_MARGIN
      const maxX = window.scrollX + window.innerWidth - half - EDGE_MARGIN
      const openUp = r.top > window.innerHeight * 0.6
      setPos({
        top: openUp ? null : r.bottom + window.scrollY + 10,
        bottom: openUp ? window.innerHeight - r.top - window.scrollY + 10 : null,
        left: Math.min(Math.max(centerX, minX), maxX),
      })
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
    <>
      <button type="button" className={className} onClick={handleToggle}>
        {label}
      </button>
      {open &&
        createPortal(
          <div
            className="contact-card"
            style={{
              top: pos.top ?? 'auto',
              bottom: pos.bottom ?? 'auto',
              left: pos.left,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <p className="contact-title label-mono">Reach me directly</p>
            <CopyRow label="Email" value={EMAIL} />
            <CopyRow label="Phone" value={PHONE} />
            <div className="contact-links">
              <a className="label-mono" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn →</a>
              <a className="label-mono" href={GITHUB} target="_blank" rel="noreferrer">GitHub →</a>
            </div>
          </div>,
          document.body
        )}
    </>
  )
}
