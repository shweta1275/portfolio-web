import { useEffect } from 'react'

// Fades/slides in every `.reveal` element inside the scope once it scrolls into
// view (adds .is-revealed once; the transition lives in index.css).
export default function useReveal(scopeRef) {
  useEffect(() => {
    const root = scopeRef?.current ?? document
    const pending = new Set(root.querySelectorAll('.reveal'))
    let ticking = false

    function check() {
      ticking = false
      const vh = window.innerHeight || document.documentElement.clientHeight
      if (!vh) {
        // can't measure the viewport — never leave content hidden
        pending.forEach((el) => el.classList.add('is-revealed'))
        pending.clear()
        detach()
        return
      }
      const limit = vh * 0.92
      pending.forEach((el) => {
        if (el.getBoundingClientRect().top < limit) {
          el.classList.add('is-revealed')
          pending.delete(el)
        }
      })
      if (pending.size === 0) detach()
    }

    function onScroll() {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(check)
      }
    }

    function detach() {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    check()
    return detach
  }, [scopeRef])
}
