import { useEffect, useState } from 'react'
import './ThemeToggle.css'

export default function ThemeToggle() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('theme') ?? 'daylight'
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  const next = theme === 'daylight' ? 'bluesync' : 'daylight'

  return (
    <button
      type="button"
      className="theme-toggle surface-glass"
      onClick={() => setTheme(next)}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
    >
      <span
        className={`theme-swatch swatch-daylight ${theme === 'daylight' ? 'is-active' : ''}`}
      />
      <span
        className={`theme-swatch swatch-bluesync ${theme === 'bluesync' ? 'is-active' : ''}`}
      />
    </button>
  )
}
