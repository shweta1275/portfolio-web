import ContactButton from './ContactCard'
import './HudFooter.css'

export default function HudFooter() {
  return (
    <footer className="hud-footer label-mono">
      <span>© 2026 Shweta Karandikar · All rights reserved</span>
      <span className="hud-footer-links">
        <a href="https://linkedin.com/in/shweta-karandikar-a7b9aa299" target="_blank" rel="noreferrer">LinkedIn</a>
        <a href="https://github.com/shweta1275" target="_blank" rel="noreferrer">GitHub</a>
        <ContactButton className="hud-footer-contact label-mono" label="Contact" />
      </span>
    </footer>
  )
}
