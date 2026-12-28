/* ================================================================
   Image lightbox (desktop): an image on a project page that is shown
   smaller than its real size opens full screen on click, Enter or Space.
   It opens fitted to the window; a click on the image (or Z) toggles
   actual size, scrollable. Esc, the close button or a click on the
   backdrop closes it, and focus returns to the image.
   Images inside one [data-lightbox-group] are a set: the left and right
   arrow keys switch between them, keeping the zoom and scroll position.
   Add data-lightbox-always to a block whose images should open even when
   the page already shows them near their real size.
   ================================================================ */
(function () {
  const desktop = window.matchMedia('(hover: hover) and (min-width: 992px)')
  // Only worth opening when the file holds noticeably more detail than the page shows.
  const MIN_GAIN = 1.15
  const SKIP = 'a, .video-container, .hero, .projects, .features, .avatar'

  const images = Array.from(document.querySelectorAll('.content img'))
    .filter(img => !img.closest(SKIP))
  if (!images.length || typeof HTMLDialogElement !== 'function') return

  // ---- dialog --------------------------------------------------------------
  const dialog = document.createElement('dialog')
  dialog.className = 'lightbox'
  dialog.setAttribute('aria-label', 'Image viewer')
  dialog.innerHTML =
    '<button type="button" class="lightbox__close" aria-label="Close image viewer">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
    '</button>' +
    '<div class="lightbox__stage"><img class="lightbox__img" alt=""></div>' +
    '<p class="lightbox__caption"></p>'
  document.body.appendChild(dialog)

  const stage = dialog.querySelector('.lightbox__stage')
  const big = dialog.querySelector('.lightbox__img')
  const caption = dialog.querySelector('.lightbox__caption')
  const closeBtn = dialog.querySelector('.lightbox__close')

  let current = null

  const always = img => Boolean(img.closest('[data-lightbox-always]'))

  function groupOf (img) {
    const box = img && img.closest('[data-lightbox-group]')
    return box ? images.filter(other => box.contains(other)) : []
  }

  function captionFor (img) {
    // In a set, name the picture (its title, such as Before or After) and say how to switch.
    const title = img.parentElement.querySelector('.split-figure__title')
    if (groupOf(img).length > 1 && title) {
      return title.textContent.trim() + ' (press ← or → to switch)'
    }
    // A caption under the image's block (small.caption) wins over the alt text.
    const block = img.closest('p, figure, div') || img
    const next = block.nextElementSibling
    if (next && next.matches('small.caption')) return next.textContent.trim()
    return (img.getAttribute('alt') || '').trim()
  }

  function setActual (on) {
    dialog.classList.toggle('is-actual', on)
    big.title = on ? 'Click to fit to window' : 'Click to view actual size'
    if (!on) stage.scrollTo(0, 0)
  }

  function fitsAlready () {
    // Actual size adds nothing when the fitted image is already shown at full resolution.
    return big.naturalWidth <= big.clientWidth * 1.02 && big.naturalHeight <= big.clientHeight * 1.02
  }

  function show (img, done) {
    current = img
    big.src = img.currentSrc || img.src
    big.alt = img.getAttribute('alt') || ''
    const text = captionFor(img)
    caption.textContent = text
    caption.hidden = !text
    const settle = () => {
      if (current !== img) return // switched again before this one loaded
      done()
    }
    if (big.complete) settle(); else big.addEventListener('load', settle, { once: true })
  }

  const setFitOnly = () => dialog.classList.toggle('is-fit-only', fitsAlready())

  function step (by) {
    const group = groupOf(current)
    if (group.length < 2) return false
    const next = group[(group.indexOf(current) + by + group.length) % group.length]
    const left = stage.scrollLeft
    const top = stage.scrollTop
    show(next, () => {
      // At actual size, stay on the same spot so the two can be compared.
      if (dialog.classList.contains('is-actual')) stage.scrollTo(left, top)
      else setFitOnly()
    })
    return true
  }

  function open (img) {
    setActual(false)
    // Read out the new caption when the arrow keys switch images.
    if (groupOf(img).length > 1) caption.setAttribute('aria-live', 'polite')
    else caption.removeAttribute('aria-live')
    document.documentElement.classList.add('is-lightbox-open')
    dialog.showModal()
    show(img, () => {
      setFitOnly()
      // On a short window the fitted image can be no bigger than the one on the page: start at actual size.
      const shown = img.getBoundingClientRect().width
      if (always(img) && !fitsAlready() && big.clientWidth < shown * MIN_GAIN) setActual(true)
    })
  }

  function close () {
    if (dialog.open) dialog.close()
  }

  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('is-lightbox-open')
    big.removeAttribute('src')
    current = null
  })
  closeBtn.addEventListener('click', close)
  // A click on the dark area around the image closes; a click on the image toggles size.
  dialog.addEventListener('click', e => {
    if (e.target === big) {
      if (!dialog.classList.contains('is-fit-only')) {
        // Keep the clicked point under the pointer when going to actual size.
        const r = big.getBoundingClientRect()
        const fx = (e.clientX - r.left) / r.width
        const fy = (e.clientY - r.top) / r.height
        const toActual = !dialog.classList.contains('is-actual')
        setActual(toActual)
        if (toActual) {
          stage.scrollTo(fx * big.naturalWidth - e.clientX, fy * big.naturalHeight - e.clientY)
        }
      }
      return
    }
    if (e.target === dialog || e.target === stage || e.target === caption) close()
  })
  dialog.addEventListener('keydown', e => {
    if ((e.key === 'z' || e.key === 'Z') && !dialog.classList.contains('is-fit-only')) {
      setActual(!dialog.classList.contains('is-actual'))
    }
    const by = { ArrowLeft: -1, ArrowRight: 1 }[e.key]
    if (by && !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey && step(by)) e.preventDefault()
  })

  // ---- triggers ------------------------------------------------------------
  function update (img) {
    const shown = img.getBoundingClientRect().width
    const on = desktop.matches && img.naturalWidth > 0 && shown > 0 &&
      (always(img) || img.naturalWidth > shown * MIN_GAIN)
    img.classList.toggle('is-zoomable', on)
    if (on) {
      img.tabIndex = 0
      img.setAttribute('role', 'button')
      img.setAttribute('aria-label', 'View larger: ' + (img.getAttribute('alt') || 'image'))
    } else if (img.hasAttribute('role')) {
      img.removeAttribute('tabindex')
      img.removeAttribute('role')
      img.removeAttribute('aria-label')
    }
  }

  images.forEach(img => {
    if (img.complete) update(img)
    img.addEventListener('load', () => update(img))
    img.addEventListener('click', () => { if (img.classList.contains('is-zoomable')) open(img) })
    img.addEventListener('keydown', e => {
      if (!img.classList.contains('is-zoomable')) return
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(img) }
    })
  })

  let timer
  const refresh = () => { clearTimeout(timer); timer = setTimeout(() => images.forEach(update), 150) }
  window.addEventListener('resize', refresh)
  if (desktop.addEventListener) desktop.addEventListener('change', () => { if (!desktop.matches) close(); refresh() })
})()
