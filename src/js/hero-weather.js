/* ================================================================
   Homepage hero: the city has bad weather until Chris shows up. At the
   top of the page the avatar and Hello card make their entrance while
   the weather stops and the sky clears. Scrolling down sends them away
   and the sky darkens again; returning to the top plays the entrance
   again. Rain and snow take turns each time the sky darkens, also from
   one visit to the next.

   Both are drawn on one canvas between the background image and the
   card. It pauses while the hero is off screen. With reduced motion the
   card stays put and the weather is a still picture. The overcast tint
   and the .is-away styles are in the SCSS (_elements-logo--priority.scss
   and _animations.scss).
   ================================================================ */
(function () {
  const canvas = document.querySelector('.hero-weather')
  const ctx = canvas && canvas.getContext && canvas.getContext('2d')
  if (!ctx || !('ResizeObserver' in window) || !('IntersectionObserver' in window)) return
  const hero = canvas.parentNode
  const intro = hero.querySelector('.hero-intro')

  // Time for the weather to stop and the sky to clear, and for both to come back.
  const CLEAR_S = 4.5
  const RETURN_S = 1.5
  // Scroll positions (px) that count as leaving and as being back at the top.
  const LEAVE_AT = 24
  const BACK_AT = 8
  const STORAGE_KEY = 'heroWeather'

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  let width = 0
  let height = 0
  let visible = false
  let away = false
  let frame = 0
  let last = 0
  // 1 is full weather under a dark sky, 0 is clear and sunny.
  let level = 1
  // The kind of weather now, rain or snow. The other one may still be finishing.
  let current = null

  // Every drop or flake has a random rank from 0 to 1 and falls only while the weather is above it,
  // so it thins out and builds up bit by bit. endS is how long the last ones need to finish.
  function isFalling (kind, item, endS) {
    return kind === current && item.rank < (level * CLEAR_S - endS) / (CLEAR_S - endS)
  }

  // One item per `per` px² of area.
  function make (area, per, create) {
    const list = []
    const count = Math.round(area / per)
    for (let i = 0; i < count; i++) {
      const item = create()
      item.rank = Math.random()
      list.push(item)
    }
    return list
  }

  // Rain: slanted streaks at three depths, plus small rings where drops land on the streets.
  const rain = (function () {
    // Sideways drift per pixel fallen.
    const SLANT = -0.16
    // Far to near. speed and length are in px.
    const LAYERS = [
      { speed: 620, length: 14, width: 1, alpha: 0.45, per: 2400 },
      { speed: 900, length: 24, width: 1.3, alpha: 0.55, per: 4500 },
      { speed: 1250, length: 40, width: 1.8, alpha: 0.6, per: 13000 }
    ]
    const SPLASH_PER = 8000
    const SPLASH_S = 0.4
    // Streets and river start about halfway down the image.
    const GROUND = 0.52
    // The last drops need this long to reach the ground.
    const END_S = 1.4
    let drops = []
    let splashes = []

    function placeSplash (splash) {
      splash.x = Math.random() * width
      splash.y = height * (GROUND + Math.random() * (1 - GROUND))
      return splash
    }

    function isOn (item) {
      return item.on
    }

    const kind = {
      name: 'rain',

      fill () {
        drops = LAYERS.map(layer => make(width * height, layer.per, () => (
          { x: Math.random() * width, y: Math.random() * (height + layer.length), vary: 0.8 + Math.random() * 0.4 }
        )))
        splashes = make(width * height * (1 - GROUND), SPLASH_PER, () => placeSplash({ age: Math.random() * SPLASH_S }))
        drops.concat([splashes]).forEach(list => list.forEach(item => { item.on = isFalling(kind, item, END_S) }))
      },

      move (seconds) {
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
            drop.on = isFalling(kind, drop, END_S)
            drop.y = 0
            drop.x = Math.random() * width
          })
        })
        splashes.forEach(splash => {
          splash.age += seconds
          if (splash.on && splash.age <= SPLASH_S) return
          splash.on = isFalling(kind, splash, END_S)
          placeSplash(splash).age = 0
        })
      },

      draw () {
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
      },

      isActive () {
        return splashes.some(isOn) || drops.some(list => list.some(isOn))
      }
    }
    return kind
  })()

  // Snow: three depths of flakes that sway as they drift down. They fall too slowly to land before
  // the sky clears, so they melt in the air.
  const snow = (function () {
    // Sideways drift per pixel fallen.
    const SLANT = -0.2
    // Far to near. speed, radius and sway are in px.
    const LAYERS = [
      { speed: 40, radius: 1.5, sway: 6, alpha: 0.75, per: 1000 },
      { speed: 70, radius: 2.1, sway: 12, alpha: 0.85, per: 2100 },
      { speed: 110, radius: 3.4, sway: 20, alpha: 0.95, per: 7000 }
    ]
    // Time for one flake to melt or appear.
    const MELT_S = 0.9
    let flakes = []

    const kind = {
      name: 'snow',

      fill () {
        flakes = LAYERS.map(layer => make(width * height, layer.per, () => (
          { x: Math.random() * width, y: Math.random() * height, vary: 0.7 + Math.random() * 0.6, phase: Math.random() * Math.PI * 2 }
        )))
        // 0 is melted, 1 is full size.
        flakes.forEach(list => list.forEach(flake => { flake.size = isFalling(kind, flake, MELT_S) ? 1 : 0 }))
      },

      move (seconds) {
        const step = seconds / MELT_S
        LAYERS.forEach((layer, i) => {
          // Far enough outside the hero that wrapping around is never seen.
          const edge = layer.sway + layer.radius * 2
          flakes[i].forEach(flake => {
            flake.size = isFalling(kind, flake, MELT_S) ? Math.min(flake.size + step, 1) : Math.max(flake.size - step, 0)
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
      },

      draw () {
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
      },

      isActive () {
        return flakes.some(list => list.some(flake => flake.size))
      }
    }
    return kind
  })()

  const kinds = [rain, snow]

  // Starts with rain, then takes turns. The last one is saved so page loads take turns too.
  function nextWeather () {
    let previous = current && current.name
    try {
      previous = previous || window.localStorage.getItem(STORAGE_KEY)
    } catch (e) {}
    current = previous === 'rain' ? snow : rain
    hero.setAttribute('data-weather', current.name)
    try {
      window.localStorage.setItem(STORAGE_KEY, current.name)
    } catch (e) {}
  }

  function fill () {
    kinds.forEach(kind => kind.fill())
  }

  function draw () {
    // Eases between the sunny image (0) and overcast (1).
    hero.style.setProperty('--overcast', (level * level * (3 - 2 * level)).toFixed(3))
    ctx.clearRect(0, 0, width, height)
    kinds.forEach(kind => {
      if (kind.isActive()) kind.draw()
    })
  }

  function tick (now) {
    // A long gap (tab in the background) counts as one short step. The first frame can be stamped
    // slightly before update() ran, so never step backwards.
    const seconds = Math.max(0, Math.min((now - last) / 1000, 0.1))
    last = now
    level = away ? Math.min(level + seconds / RETURN_S, 1) : Math.max(level - seconds / CLEAR_S, 0)
    kinds.forEach(kind => {
      if (kind === current || kind.isActive()) kind.move(seconds)
    })
    draw()
    // Nothing left to do once it is clear.
    if (away || level > 0 || kinds.some(kind => kind.isActive())) frame = window.requestAnimationFrame(tick)
  }

  function showFull () {
    level = 1
    fill()
    draw()
  }

  function update () {
    window.cancelAnimationFrame(frame)
    if (!width || !height) return
    if (reducedMotion.matches) {
      showFull()
    } else if (visible) {
      last = window.performance.now()
      frame = window.requestAnimationFrame(tick)
    } else if (away) {
      // Out of sight: be in full weather by the time the hero is seen again.
      showFull()
    }
  }

  function leave () {
    away = true
    nextWeather()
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

  nextWeather()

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
