/* ================================================================
   Homepage hero: it snows on the city until Chris shows up. At the top
   of the page the avatar and Hello card make their entrance while the
   snow stops and the sky clears. Scrolling down sends them away and the
   snow comes back; returning to the top plays the entrance again.

   The snow is drawn on a canvas between the background image and the
   card: three depths of flakes that sway as they drift down. They fall
   too slowly to land before the sky clears, so they melt in the air. It
   pauses while the hero is off screen. With reduced motion the card
   stays put and the snow is a still picture. The overcast tint and the
   .is-away styles are in the SCSS (_elements-logo--priority.scss and
   _animations.scss).
   ================================================================ */
(function () {
  const canvas = document.querySelector('.hero-snow')
  const ctx = canvas && canvas.getContext && canvas.getContext('2d')
  if (!ctx || !('ResizeObserver' in window) || !('IntersectionObserver' in window)) return
  const hero = canvas.parentNode
  const intro = hero.querySelector('.hero-intro')

  // Sideways drift per pixel fallen.
  const SLANT = -0.2
  // Far to near. speed, radius and sway are in px, per is hero area (px²) per flake.
  const LAYERS = [
    { speed: 40, radius: 1.5, sway: 6, alpha: 0.75, per: 1000 },
    { speed: 70, radius: 2.1, sway: 12, alpha: 0.85, per: 2100 },
    { speed: 110, radius: 3.4, sway: 20, alpha: 0.95, per: 7000 }
  ]
  // Time for the snow to stop and the sky to clear, and for both to come back.
  const CLEAR_S = 7.5
  const RETURN_S = 1.5
  // Time for one flake to melt or appear.
  const MELT_S = 0.9
  // Scroll positions (px) that count as leaving and as being back at the top.
  const LEAVE_AT = 24
  const BACK_AT = 8

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  let width = 0
  let height = 0
  let flakes = []
  let visible = false
  let away = false
  let frame = 0
  let last = 0
  // 1 is full snow under a dark sky, 0 is clear and sunny.
  let snow = 1

  // Every flake has a random rank from 0 to 1 and shows only while the snow is above it,
  // so the snow thins out and builds up flake by flake.
  function isFalling (flake) {
    return flake.rank < (snow * CLEAR_S - MELT_S) / (CLEAR_S - MELT_S)
  }

  function fill () {
    flakes = LAYERS.map(layer => {
      const list = []
      const count = Math.round(width * height / layer.per)
      for (let i = 0; i < count; i++) {
        const flake = {
          x: Math.random() * width,
          y: Math.random() * height,
          vary: 0.7 + Math.random() * 0.6,
          phase: Math.random() * Math.PI * 2,
          rank: Math.random()
        }
        // 0 is melted, 1 is full size.
        flake.size = isFalling(flake) ? 1 : 0
        list.push(flake)
      }
      return list
    })
  }

  function move (seconds) {
    LAYERS.forEach((layer, i) => {
      // Far enough outside the hero that wrapping around is never seen.
      const edge = layer.sway + layer.radius * 2
      flakes[i].forEach(flake => {
        const step = seconds / MELT_S
        flake.size = isFalling(flake) ? Math.min(flake.size + step, 1) : Math.max(flake.size - step, 0)
        const fall = layer.speed * flake.vary * seconds
        flake.phase += seconds * 1.4 * flake.vary
        flake.y += fall
        flake.x += fall * SLANT
        if (flake.x < -edge) flake.x += width + edge * 2
        if (flake.y > height + edge) {
          flake.y = -edge
          flake.x = Math.random() * width
        }
      })
    })
  }

  function draw () {
    // Eases between the sunny image (0) and overcast (1).
    hero.style.setProperty('--overcast', (snow * snow * (3 - 2 * snow)).toFixed(3))
    ctx.clearRect(0, 0, width, height)
    LAYERS.forEach((layer, i) => {
      ctx.beginPath()
      flakes[i].forEach(flake => {
        if (!flake.size) return
        const x = flake.x + Math.sin(flake.phase) * layer.sway
        const radius = layer.radius * flake.vary * flake.size
        ctx.moveTo(x + radius, flake.y)
        ctx.arc(x, flake.y, radius, 0, Math.PI * 2)
      })
      ctx.fillStyle = `rgba(255, 255, 255, ${layer.alpha})`
      ctx.fill()
    })
  }

  function tick (now) {
    // A long gap (tab in the background) counts as one short step. The first frame can be stamped
    // slightly before update() ran, so never step backwards.
    const seconds = Math.max(0, Math.min((now - last) / 1000, 0.1))
    last = now
    snow = away ? Math.min(snow + seconds / RETURN_S, 1) : Math.max(snow - seconds / CLEAR_S, 0)
    move(seconds)
    draw()
    // Nothing left to do once every flake has melted.
    if (away || snow > 0 || flakes.some(list => list.some(flake => flake.size))) frame = window.requestAnimationFrame(tick)
  }

  function update () {
    window.cancelAnimationFrame(frame)
    if (!width || !height) return
    if (reducedMotion.matches) {
      snow = 1
      fill()
      draw()
    } else if (visible) {
      last = window.performance.now()
      frame = window.requestAnimationFrame(tick)
    } else if (away) {
      // Out of sight: be in full snow by the time the hero is seen again.
      snow = 1
      fill()
      draw()
    }
  }

  function leave () {
    away = true
    hero.classList.add('is-away')
    update()
  }

  function comeBack () {
    away = false
    // Dropping the animations for one layout pass makes them play from the start.
    hero.classList.add('is-reset')
    hero.classList.remove('is-away')
    hero.getBoundingClientRect()
    hero.classList.remove('is-reset')
    update()
  }

  function onScroll () {
    if (!height) return
    const y = window.pageYOffset
    if (reducedMotion.matches) {
      if (away) comeBack()
    } else if (away) {
      if (y <= BACK_AT) comeBack()
    } else {
      // On short screens the card stays until it has been scrolled fully into view.
      const cardEnd = intro.getBoundingClientRect().bottom + y - window.innerHeight
      if (y > Math.max(LEAVE_AT, cardEnd)) leave()
    }
  }

  new window.ResizeObserver(() => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    width = canvas.clientWidth
    height = canvas.clientHeight
    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    fill()
    update()
    // The page can open already scrolled down.
    onScroll()
  }).observe(canvas)

  new window.IntersectionObserver(entries => {
    visible = entries[entries.length - 1].isIntersecting
    update()
  }).observe(canvas)

  window.addEventListener('scroll', onScroll, { passive: true })
  if (reducedMotion.addEventListener) {
    reducedMotion.addEventListener('change', () => {
      onScroll()
      update()
    })
  }
})()
