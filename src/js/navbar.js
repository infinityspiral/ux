window.addEventListener('load', () => {
  /* ================================================================
         NavBar + Section Nav — vanilla JS behaviour
         ================================================================ */
  (function () {
    const nav = document.getElementById('mainNav')
    const burger = document.getElementById('burgerBtn')
    const drawer = document.getElementById('mobileDrawer')

    // ── Sticky scroll shadow ──────────────────────────────────────
    if (nav.dataset.sticky === 'true') {
      const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 4)
      window.addEventListener('scroll', onScroll, { passive: true })
      onScroll()
    }

    // ── Desktop dropdowns ─────────────────────────────────────────
    const dropdownTriggers = nav.querySelectorAll('.ds-nav__links .ds-nav__link[aria-haspopup]')

    function closeAllDropdowns (except) {
      dropdownTriggers.forEach(btn => {
        if (btn === except) return
        btn.setAttribute('aria-expanded', 'false')
        document.getElementById(btn.getAttribute('aria-controls')).hidden = true
      })
    }

    dropdownTriggers.forEach(btn => {
      const panel = document.getElementById(btn.getAttribute('aria-controls'))
      btn.addEventListener('click', e => {
        e.stopPropagation()
        const isOpen = btn.getAttribute('aria-expanded') === 'true'
        closeAllDropdowns(btn)
        btn.setAttribute('aria-expanded', String(!isOpen))
        panel.hidden = isOpen
      })
    })

    document.addEventListener('click', () => closeAllDropdowns(null))
    nav.addEventListener('click', e => e.stopPropagation())
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAllDropdowns(null) })

    // ── Mobile drawer open/close ──────────────────────────────────
    function openDrawer () {
      burger.setAttribute('aria-expanded', 'true')
      burger.setAttribute('aria-label', 'Close menu')
      drawer.hidden = false
      drawer.style.animation = 'ds-drawer-in .22s ease'
      syncDrawerPanel() // show correct panel
    }
    function closeDrawer () {
      burger.setAttribute('aria-expanded', 'false')
      burger.setAttribute('aria-label', 'Open menu')
      drawer.hidden = true
    }

    burger.addEventListener('click', () => {
      burger.getAttribute('aria-expanded') === 'true' ? closeDrawer() : openDrawer()
    })

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 768) closeDrawer()
    })

    // ── Mobile accordion sub-menus ────────────────────────────────
    const drawerToggles = drawer.querySelectorAll('.ds-nav__drawer-toggle')
    drawerToggles.forEach(btn => {
      const sub = document.getElementById(btn.getAttribute('aria-controls'))
      btn.addEventListener('click', () => {
        const isOpen = btn.getAttribute('aria-expanded') === 'true'
        drawerToggles.forEach(b => {
          if (b === btn) return
          b.setAttribute('aria-expanded', 'false')
          document.getElementById(b.getAttribute('aria-controls')).hidden = true
        })
        btn.setAttribute('aria-expanded', String(!isOpen))
        sub.hidden = isOpen
      })
    })

    // Close drawer when any drawer link is tapped
    drawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => closeDrawer())
    })

    // ── Active nav link (hash-based) ──────────────────────────────
    function setActiveNavLink () {
      const hash = location.hash || '#'
      nav.querySelectorAll('.ds-nav__link, .ds-nav__drawer-link').forEach(el => {
        el.classList.toggle('is-active', el.getAttribute('href') === hash)
      })
    }
    window.addEventListener('hashchange', setActiveNavLink)
    setActiveNavLink()

    /* ==============================================================
           SECTION NAV
           Discovers all <section data-title>, builds desktop sidebar
           and mobile drawer panel, tracks active section.
           ============================================================== */

    const sectionNavEl = document.getElementById('sectionNav')
    const drawerPanelMain = document.getElementById('drawerPanelMain')
    const drawerPanelSections = document.getElementById('drawerPanelSections')
    const drawerSectionLinks = document.getElementById('drawerSectionLinks')
    const drawerBackBtn = document.getElementById('drawerBackBtn')

    // Discover sections
    const sections = Array.from(document.querySelectorAll('[data-title]'))

    // Auto-assign ids if missing
    sections.forEach((sec, i) => { if (!sec.id) sec.id = 'ds-sec-' + i })

    // Smooth-scroll helper (works around sticky header height)
    // Images above the target can still be loading while the smooth scroll runs,
    // which pushes the section down after its position was measured. So once the
    // scroll comes to rest, re-measure and re-aim until it lands (or the user
    // takes over by scrolling themselves).
    let settleTimer = null
    function scrollToSection (sec) {
      const offset = nav.offsetHeight + 12
      const aim = () => window.scrollTo({ top: sec.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' })
      clearInterval(settleTimer)
      aim()

      let lastY = -1
      let polls = 0
      const stop = () => {
        clearInterval(settleTimer)
        ;['wheel', 'touchstart', 'keydown'].forEach(t => window.removeEventListener(t, stop))
      }
      ;['wheel', 'touchstart', 'keydown'].forEach(t => window.addEventListener(t, stop, { passive: true }))
      settleTimer = setInterval(() => {
        if (++polls > 40) return stop() // ~8s cap
        if (window.scrollY !== lastY) { lastY = window.scrollY; return } // still moving
        const drift = sec.getBoundingClientRect().top - offset
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1
        if (Math.abs(drift) <= 2 || (drift > 0 && atBottom)) return stop()
        aim()
        lastY = -1
      }, 200)
    }

    // Which drawer panel to show: section panel if any section is visible
    function syncDrawerPanel () {
      if (sections.length === 0) return
      const anyVisible = sections.some(sec => {
        const r = sec.getBoundingClientRect()
        return r.top < window.innerHeight && r.bottom > 0
      })
      drawerPanelMain.hidden = anyVisible
      drawerPanelSections.hidden = !anyVisible
    }

    if (sections.length > 0) {
      /* ── Build desktop sidebar ─────────────────────────────────── */
      sections.forEach((sec, i) => {
        if (i > 0) {
          const hr = document.createElement('div')
          hr.className = 'ds-section-nav__divider'
          sectionNavEl.appendChild(hr)
        }

        const a = document.createElement('a')
        a.href = '#' + sec.id
        a.className = 'ds-section-nav__link'
        a.dataset.sectionId = sec.id
        a.innerHTML =
                    '<span class="ds-section-nav__dot"></span>' +
                    `<span class="ds-section-nav__label">${sec.dataset.title}</span>`

        a.addEventListener('click', e => {
          e.preventDefault()
          scrollToSection(sec)
        })
        sectionNavEl.appendChild(a)
      })

      // Show the full list on arrival, then shrink to dots so it stays
      // out of the content. Hover or focus opens it again.
      // Scrolling collapses it straight away, so it never sits over the
      // content someone has started reading.
      // Only where the open list fits beside the content: on narrower windows
      // it would cover the text, so there it starts as dots.
      const introFits = () => {
        const labels = Array.from(sectionNavEl.querySelectorAll('.ds-section-nav__label'))
        const labelWidth = Math.max(...labels.map(el => el.scrollWidth)) // full text width, even while clipped
        const openRight = sectionNavEl.getBoundingClientRect().right + labelWidth + 24 // extra gap and padding when open, plus clearance
        return Array.from(document.querySelectorAll('section :is(h1, h2, h3, h4, p, li, small, img)')).every(el => {
          const r = el.getBoundingClientRect()
          return r.width === 0 || r.right <= 0 || r.left >= openRight
        })
      }
      sectionNavEl.classList.add('is-visible')
      if (introFits()) sectionNavEl.classList.add('is-expanded')
      const collapseIntro = () => {
        clearTimeout(introTimer)
        window.removeEventListener('scroll', collapseIntro)
        sectionNavEl.classList.remove('is-expanded')
      }
      const introTimer = setTimeout(collapseIntro, 1500)
      window.addEventListener('scroll', collapseIntro, { passive: true })

      /* ── Build mobile drawer section panel ─────────────────────── */
      sections.forEach(sec => {
        const a = document.createElement('a')
        a.href = '#' + sec.id
        a.className = 'ds-nav__drawer-link'
        a.dataset.sectionId = sec.id
        a.textContent = sec.dataset.title
        a.addEventListener('click', e => {
          e.preventDefault()
          closeDrawer()
          // slight delay so drawer animation finishes before scroll
          setTimeout(() => scrollToSection(sec), 130)
        })
        drawerSectionLinks.appendChild(a)
      })

      /* ── Back button ───────────────────────────────────────────── */
      drawerBackBtn.addEventListener('click', () => {
        drawerPanelSections.hidden = true
        drawerPanelMain.hidden = false
      })

      /* ── IntersectionObserver — active state ───────────────────── */
      function updateActive (id) {
        sectionNavEl.querySelectorAll('.ds-section-nav__link').forEach(a => {
          a.classList.toggle('is-active', a.dataset.sectionId === id)
        })
        drawerSectionLinks.querySelectorAll('.ds-nav__drawer-link').forEach(a => {
          a.classList.toggle('is-active', a.dataset.sectionId === id)
        })
      }

      // Active section = the last one whose top has reached the line just under the
      // sticky nav (where a quick-jump click puts it). A band-based observer picked the
      // wrong item when two titled headings sit close together. At the very bottom a
      // short last section can't scroll up to that line, so there the last section in
      // view wins.
      let spyQueued = false
      function spy () {
        spyQueued = false
        const line = nav.offsetHeight + 24
        let current = sections[0]
        sections.forEach(sec => { if (sec.getBoundingClientRect().top <= line) current = sec })
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
        if (atBottom) {
          sections.forEach(sec => { if (sec.getBoundingClientRect().top < window.innerHeight) current = sec })
        }
        updateActive(current.id)
      }
      window.addEventListener('scroll', () => {
        if (!spyQueued) { spyQueued = true; requestAnimationFrame(spy) }
      }, { passive: true })
      window.addEventListener('resize', spy)
      spy()
    }

    /* ==============================================================
           Expose syncDrawerPanel so openDrawer() can call it
           ============================================================== */
    function syncDrawerPanel () {
      if (sections.length === 0) return
      const anyVisible = sections.some(sec => {
        const r = sec.getBoundingClientRect()
        return r.top < window.innerHeight && r.bottom > 0
      })
      drawerPanelMain.hidden = anyVisible
      drawerPanelSections.hidden = !anyVisible
    }
  })()
})

/* ================================================================
   Esc on a case study goes back to the project cards on the homepage.
   Registered before the nav's own handlers, so it sees an open menu,
   drawer or lightbox first and leaves Esc to close that instead.
   ================================================================ */
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
  if (/(^|\/)(index\.html)?$/.test(location.pathname)) return // already on the homepage
  if (document.querySelector('dialog[open], [aria-expanded="true"]')) return // lightbox, dropdown or drawer open
  const t = e.target
  if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return // typing in a field
  location.href = 'index.html#projects'
})
