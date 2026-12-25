/* ================================================================
   Homepage project cards: each card waits on its screenshot side and
   turns over to its front, one after another, as it scrolls into view.
   Plays once per card. Without JS or with reduced motion the cards
   simply sit on their front side.
   ================================================================ */
(function () {
  const STAGGER_MS = 140
  // Matches the .is-dealing transition in _elements-logo--priority.scss.
  const TURN_MS = 700

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  if (reducedMotion.matches || !('IntersectionObserver' in window)) return

  const cards = Array.prototype.slice.call(document.querySelectorAll('a.project-flip'))
  let nextStart = 0

  function deal (card) {
    // Queue behind any card still waiting its turn, so rows that arrive together stay in order.
    const now = Date.now()
    const start = Math.max(now, nextStart)
    nextStart = start + STAGGER_MS
    setTimeout(() => {
      card.classList.add('is-dealing')
      card.classList.remove('is-waiting')
      setTimeout(() => card.classList.remove('is-dealing'), TURN_MS)
    }, start - now)
  }

  const observer = new window.IntersectionObserver(entries => {
    entries
      .filter(entry => entry.isIntersecting)
      .sort((a, b) => cards.indexOf(a.target) - cards.indexOf(b.target))
      .forEach(entry => {
        observer.unobserve(entry.target)
        deal(entry.target)
      })
  }, { threshold: 0.4 })

  cards.forEach(card => {
    card.classList.add('is-waiting')
    observer.observe(card)
  })
})()
