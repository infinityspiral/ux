/* ================================================================
   Homepage project cards: the first row is dealt onto the page like
   playing cards. As it scrolls into view its cards fly in one after
   another from a deck just above the middle of the screen, spin into
   place, and turn over to their front. All the other cards then simply
   appear, with no motion of their own. Plays once. Desktop only: on phones and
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
  if (!cards.length) return
  const top = cards[0].getBoundingClientRect().top
  const firstRow = cards.filter(card => Math.abs(card.getBoundingClientRect().top - top) < 2)
  const rest = cards.filter(card => firstRow.indexOf(card) === -1)
  let nextStart = 0
  let dealt = 0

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

  function showAll () {
    observer.disconnect()
    restObserver.disconnect()
    firstRow.forEach(card => card.classList.remove('is-waiting'))
    rest.forEach(card => card.classList.remove('is-held'))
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
    dealt++
    if (dealt === firstRow.length) setTimeout(showAll, start - now + DEAL_MS)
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

  // Someone who lands further down the page never sees the first row dealt: show everything.
  const restObserver = new window.IntersectionObserver(entries => {
    const passed = firstRow[0].getBoundingClientRect().top < 0
    if (!dealt && passed && entries.some(entry => entry.isIntersecting)) showAll()
  })

  firstRow.forEach(card => {
    card.classList.add('is-waiting')
    observer.observe(card)
  })
  rest.forEach(card => {
    card.classList.add('is-held')
    restObserver.observe(card)
  })
  // Never leave keyboard focus on a card that can't be seen yet.
  cards.forEach(card => card.addEventListener('focus', () => {
    if (card.matches('.is-waiting, .is-held')) showAll()
  }))
})()
