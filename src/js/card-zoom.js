/* ================================================================
   Homepage project cards: on desktop, a click zooms the card toward
   the viewer while the page fades out, then the project page opens
   and fades in (see the page-enter flag set in _header.pug).
   ================================================================ */
(function () {
  const desktop = window.matchMedia('(hover: hover) and (min-width: 992px)')
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  // Navigate once the card fills the screen and has washed to the page colour: the browser
  // holds that plain frame until the next page paints, and that page fades in from it.
  const NAVIGATE_MS = 560

  let veil = null
  let launching = null
  let host = null

  function reset () {
    if (launching) {
      launching.classList.remove('is-launching')
      launching.style.transform = ''
      launching = null
    }
    if (veil) veil.classList.remove('is-visible')
    if (host) host.classList.remove('is-zoom-host')
    document.documentElement.classList.remove('is-card-launching')
  }

  // Fetch the project page as soon as the pointer or focus reaches a card, so it is ready to
  // paint the moment the zoom hands over.
  const prefetched = new Set()
  function prefetch (href) {
    if (prefetched.has(href)) return
    prefetched.add(href)
    const link = document.createElement('link')
    link.rel = 'prefetch'
    link.href = href
    document.head.appendChild(link)
  }

  document.querySelectorAll('a.project-flip').forEach(card => {
    card.addEventListener('pointerenter', () => { if (desktop.matches) prefetch(card.href) })
    card.addEventListener('focus', () => prefetch(card.href))
    card.addEventListener('click', e => {
      // Let new-tab / new-window clicks, touch screens and reduced motion behave normally.
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      if (!desktop.matches || reducedMotion.matches || launching) return
      e.preventDefault()

      // The cards sit in a .content box that is its own stacking context (z-index 1), so the
      // veil goes inside it and the box is lifted above the nav for the length of the zoom.
      host = card.closest('.content') || document.body
      if (!veil) {
        veil = document.createElement('div')
        veil.className = 'card-zoom-veil'
      }
      host.appendChild(veil)
      host.classList.add('is-zoom-host')

      // Move the card to the middle of the screen and grow it until it covers the whole
      // viewport (with a little spare, so no edge or rounded corner shows).
      const r = card.getBoundingClientRect()
      const dx = window.innerWidth / 2 - (r.left + r.width / 2)
      const dy = window.innerHeight / 2 - (r.top + r.height / 2)
      const scale = Math.max(window.innerWidth / r.width, window.innerHeight / r.height) * 1.08

      launching = card
      document.documentElement.classList.add('is-card-launching')
      card.classList.add('is-launching')
      // Force a style flush so the transition starts from the card's resting place.
      void card.offsetWidth
      card.style.transform = `translate(${dx}px, ${dy}px) scale(${scale})`
      veil.classList.add('is-visible')

      try { sessionStorage.setItem('pageEnter', '1') } catch (err) {}
      const href = card.href
      prefetch(href)
      setTimeout(() => { window.location.href = href }, NAVIGATE_MS)
    })
  })

  // Coming back with the Back button can restore this page from the cache mid-zoom.
  window.addEventListener('pageshow', reset)
})()
