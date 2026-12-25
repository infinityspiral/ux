/* ================================================================
   Homepage project cards: dealt onto the page like playing cards. As
   cards scroll into view they fly in one after another from a deck
   just above the middle of the screen, spin into place, and turn over
   to their front. Plays once per card. Desktop only: on phones and
   tablets, without JS or with reduced motion the cards simply sit on
   their front side.
   ================================================================ */
(function () {
  const STAGGER_MS = 130
  const FLY_MS = 600
  // Fly-in plus the end of the turn (0.25s delay + 0.5s) in _elements-logo--priority.scss.
  const DEAL_MS = 750

  // Same desktop test as card-zoom.js.
  const desktop = window.matchMedia('(hover: hover) and (min-width: 992px)')
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  if (!desktop.matches || reducedMotion.matches || !('IntersectionObserver' in window) || !Element.prototype.animate) return

  const cards = Array.prototype.slice.call(document.querySelectorAll('a.project-flip'))
  let nextStart = 0

  function fly (card) {
    // Measured at the moment of the deal, so scrolling while cards wait doesn't move the deck.
    const r = card.getBoundingClientRect()
    const dx = document.documentElement.clientWidth / 2 - (r.left + r.width / 2)
    const dy = -r.bottom - 40
    // Cards bound for the left spin one way, cards for the right the other.
    const spin = dx < -1 ? -50 : dx > 1 ? 50 : 24
    card.animate([
      { transform: `translate(${dx}px, ${dy}px) rotate(${spin}deg) scale(1.08)`, easing: 'cubic-bezier(0.15, 0.7, 0.3, 1)' },
      { transform: `translate(0, 0) rotate(${-spin / 20}deg) scale(1.02)`, offset: 0.8, easing: 'ease-out' },
      { transform: 'none' }
    ], { duration: FLY_MS })
  }

  function deal (card) {
    // Queue behind any card still waiting its turn, so rows that arrive together stay in order.
    const now = Date.now()
    const start = Math.max(now, nextStart)
    nextStart = start + STAGGER_MS
    setTimeout(() => {
      // Keyboard focus may already have shown this card.
      if (!card.classList.contains('is-waiting')) return
      fly(card)
      card.classList.add('is-dealing')
      card.classList.remove('is-waiting')
      setTimeout(() => card.classList.remove('is-dealing'), DEAL_MS)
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
    // Never leave keyboard focus on a card that can't be seen yet.
    card.addEventListener('focus', () => {
      observer.unobserve(card)
      card.classList.remove('is-waiting')
    })
  })
})()
