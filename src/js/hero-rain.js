/* ================================================================
   Homepage hero: it rains on the city until Chris shows up. At the top
   of the page the avatar and Hello card make their entrance while the
   rain stops and the sky clears. Scrolling down sends them away and the
   rain comes back; returning to the top plays the entrance again.

   The rain is drawn on a canvas between the background image and the
   card: three depths of slanted streaks, plus small rings where drops
   land on the streets. It pauses while the hero is off screen. With
   reduced motion the card stays put and the rain is a still picture.
   The overcast tint and the .is-away styles are in the SCSS
   (_elements-logo--priority.scss and _animations.scss).
   ================================================================ */
(function () {
  const canvas = document.querySelector('.hero-rain')
  const ctx = canvas && canvas.getContext && canvas.getContext('2d')
  if (!ctx || !('ResizeObserver' in window) || !('IntersectionObserver' in window)) return
  const hero = canvas.parentNode
  const intro = hero.querySelector('.hero-intro')

  // Sideways drift per pixel fallen.
  const SLANT = -0.16
  // Far to near. speed and length are in px, per is hero area (px²) per drop.
  const LAYERS = [
    { speed: 620, length: 14, width: 1, alpha: 0.45, per: 2400 },
    { speed: 900, length: 24, width: 1.3, alpha: 0.55, per: 4500 },
    { speed: 1250, length: 40, width: 1.8, alpha: 0.6, per: 13000 }
  ]
  const SPLASH_PER = 8000
  const SPLASH_S = 0.4
  // Streets and river start about halfway down the image.
  const GROUND = 0.52
  // Time for the rain to stop and the sky to clear, and for both to come back.
  const CLEAR_S = 7.5
  const RETURN_S = 1.5
  // The last drops need this long to reach the ground, so new ones stop that much earlier.
  const LAST_FALL_S = 1.4
  // Scroll positions (px) that count as leaving and as being back at the top.
  const LEAVE_AT = 24
  const BACK_AT = 8

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  let width = 0
  let height = 0
  let drops = []
  let splashes = []
  let visible = false
  let away = false
  let frame = 0
  let last = 0
  // 1 is full rain under a dark sky, 0 is dry and sunny.
  let wet = 1

  // Every drop and splash has a random rank from 0 to 1 and falls only while the rain is above it,
  // so the rain thins out and builds up drop by drop.
  function isFalling (item) {
    return item.rank < (wet * CLEAR_S - LAST_FALL_S) / (CLEAR_S - LAST_FALL_S)
  }

  function placeSplash (splash) {
    splash.x = Math.random() * width
    splash.y = height * (GROUND + Math.random() * (1 - GROUND))
    return splash
  }

  function make (count, create) {
    const list = []
    for (let i = 0; i < count; i++) {
      const item = create()
      item.rank = Math.random()
      item.on = isFalling(item)
      list.push(item)
    }
    return list
  }

  function fill () {
    drops = LAYERS.map(layer => make(Math.round(width * height / layer.per), () => (
      { x: Math.random() * width, y: Math.random() * (height + layer.length), vary: 0.8 + Math.random() * 0.4 }
    )))
    splashes = make(Math.round(width * height * (1 - GROUND) / SPLASH_PER), () => (
      placeSplash({ age: Math.random() * SPLASH_S })
    ))
  }

  function move (seconds) {
    LAYERS.forEach((layer, i) => {
      drops[i].forEach(drop => {
        if (drop.on) {
          const fall = layer.speed * drop.vary * seconds
          drop.y += fall
          drop.x += fall * SLANT
          // Blown out on the left, back in on the right.
          if (drop.x < 0) drop.x += width
          if (drop.y - layer.length * drop.vary <= height) return
        }
        drop.on = isFalling(drop)
        drop.y = 0
        drop.x = Math.random() * width
      })
    })
    splashes.forEach(splash => {
      splash.age += seconds
      if (splash.on && splash.age <= SPLASH_S) return
      splash.on = isFalling(splash)
      placeSplash(splash).age = 0
    })
  }

  function draw () {
    // Eases between the sunny image (0) and overcast (1).
    hero.style.setProperty('--overcast', (wet * wet * (3 - 2 * wet)).toFixed(3))
    ctx.clearRect(0, 0, width, height)
    ctx.lineCap = 'round'
    LAYERS.forEach((layer, i) => {
      ctx.beginPath()
      drops[i].forEach(drop => {
        if (!drop.on) return
        const length = layer.length * drop.vary
        ctx.moveTo(drop.x, drop.y)
        ctx.lineTo(drop.x - length * SLANT, drop.y - length)
      })
      ctx.lineWidth = layer.width
      ctx.strokeStyle = `rgba(226, 238, 250, ${layer.alpha})`
      ctx.stroke()
    })
    ctx.lineWidth = 1
    splashes.forEach(splash => {
      if (!splash.on) return
      const t = Math.min(splash.age / SPLASH_S, 1)
      // Rings lower in the picture are closer, so they are larger.
      const radius = (1 + 5 * t) * (0.5 + splash.y / height)
      ctx.beginPath()
      ctx.ellipse(splash.x, splash.y, radius, radius * 0.4, 0, 0, Math.PI * 2)
      ctx.strokeStyle = `rgba(226, 238, 250, ${0.7 * (1 - t)})`
      ctx.stroke()
    })
  }

  function isOn (item) {
    return item.on
  }

  function tick (now) {
    // A long gap (tab in the background) counts as one short step. The first frame can be stamped
    // slightly before update() ran, so never step backwards.
    const seconds = Math.max(0, Math.min((now - last) / 1000, 0.1))
    last = now
    wet = away ? Math.min(wet + seconds / RETURN_S, 1) : Math.max(wet - seconds / CLEAR_S, 0)
    move(seconds)
    draw()
    // Nothing left to do once it is dry.
    if (away || wet > 0 || splashes.some(isOn) || drops.some(list => list.some(isOn))) frame = window.requestAnimationFrame(tick)
  }

  function update () {
    window.cancelAnimationFrame(frame)
    if (!width || !height) return
    if (reducedMotion.matches) {
      wet = 1
      fill()
      draw()
    } else if (visible) {
      last = window.performance.now()
      frame = window.requestAnimationFrame(tick)
    } else if (away) {
      // Out of sight: be in full rain by the time the hero is seen again.
      wet = 1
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
