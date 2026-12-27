/* Password screen for the whole site. Loaded in <head> by every page.
 * It is a light deterrent, not real security: the page source is still public.
 *
 * Set or change the password with: node scripts/set-password.js
 * While PASSWORD_HASH is empty the screen is off. */
(function () {
  var PASSWORD_HASH = 'c14569ad4667ead11fecc72ae21855e3f1fca4746d0f8c55b87980baeed7f069'
  var SALT = 'ux-portfolio-gate'
  var ITERATIONS = 200000
  var DAYS = 30
  var KEY = 'siteGate'

  if (!PASSWORD_HASH) return

  // The saved value holds the hash, so changing the password locks everyone out again.
  try {
    var saved = JSON.parse(localStorage.getItem(KEY))
    if (saved && saved.hash === PASSWORD_HASH && saved.expires > Date.now()) return
  } catch (e) {}

  var pageTitle = ''
  var root = document.documentElement
  root.classList.add('gate-locked')

  var style = document.createElement('style')
  style.textContent = [
    '.gate-locked body > :not(#gate) { display: none !important; }',
    '#gate { position: fixed; inset: 0; z-index: 9999; overflow: auto; display: flex; align-items: center; justify-content: center; padding: 24px; box-sizing: border-box; background: #1A1A1A; color: #EDEDED; color-scheme: dark; font: 400 16px/1.5 "Source Sans 3", Arial, sans-serif; text-align: left; }',
    '.gate-locked, .gate-locked body { background: #1A1A1A !important; }',
    '#gate * { box-sizing: border-box; }',
    '#gate form { width: 100%; max-width: 336px; margin: auto; }',
    '#gate h1 { margin: 0 0 32px; padding: 0; color: #EDEDED; font: 400 24px/1.3 "Uncial Antiqua", Georgia, serif; letter-spacing: normal; text-transform: none; text-align: center; }',
    '#gate label { display: block; margin: 0 0 8px; padding: 0; color: #B8B8B8; font: 700 16px/1.5 "Source Sans 3", Arial, sans-serif; }',
    '#gate input { display: block; width: 100%; height: 48px; margin: 0; padding: 0 16px; border: 1px solid rgba(255, 255, 255, 0.35); border-radius: 8px; background: transparent; color: #EDEDED; font: 400 16px/1.5 "Source Sans 3", Arial, sans-serif; }',
    '#gate input[aria-invalid="true"] { border-color: #EDEDED; }',
    // Replaces the blue fill browsers put on saved passwords.
    '#gate input:-webkit-autofill { -webkit-text-fill-color: #EDEDED; caret-color: #EDEDED; box-shadow: inset 0 0 0 48px #1A1A1A; }',
    '#gate button { display: block; width: 100%; height: 48px; margin: 24px 0 0; padding: 0 16px; border: 0; border-radius: 8px; background: #D6D6D6; color: #1A1A1A; font: 700 16px/1.5 "Source Sans 3", Arial, sans-serif; cursor: pointer; transition: opacity 150ms ease-out; }',
    // Hidden until something is typed. Works through the blank placeholder on the input, and keeps its space so nothing jumps.
    '#gate input:placeholder-shown ~ button { visibility: hidden; opacity: 0; }',
    '#gate button:hover { background: #EDEDED; }',
    '#gate input:focus-visible, #gate button:focus-visible { outline: 3px solid #B8B8B8; outline-offset: 2px; }',
    '#gate-error { display: flex; gap: 8px; margin: 8px 0 0; padding: 0; color: #EDEDED; font: 400 16px/1.5 "Source Sans 3", Arial, sans-serif; }',
    '#gate-error:empty { display: none; }',
    '#gate-error svg { flex: none; width: 16px; height: 24px; }',
    // Flies above the form, in the empty part of the screen.
    '#gate-rv { position: fixed; top: 8vh; left: 0; width: min(60vw, 560px); max-width: none; height: auto; margin: 0; pointer-events: none; }',
    '@media (max-width: 600px) { #gate form { max-width: none; padding: 0 24px; } #gate h1 { margin: 0 -24px 32px; } }'
  ].join('\n')
  document.head.appendChild(style)

  var font = document.createElement('link')
  font.rel = 'stylesheet'
  font.href = 'https://fonts.googleapis.com/css2?family=Uncial+Antiqua&display=swap'
  document.head.appendChild(font)

  var ERROR_ICON = '<svg viewBox="0 0 16 24" aria-hidden="true"><circle cx="8" cy="12" r="8" fill="#EDEDED"/><path d="M8 7.5v5.5M8 15v2" stroke="#1A1A1A" stroke-width="2"/></svg>'

  // "Mellon" is Elvish for friend.
  function isFriend (guess) {
    return guess === 'friend' || guess === 'mellon'
  }

  function wrongMessage (guess) {
    if (isFriend(guess)) return 'Nice try Gandalf.'
    if (guess === '1234' || guess === '12345') return 'It\'s what an idiot would put on his luggage.'
    if (/^valley ?forge$/.test(guess)) return 'Are you trying to steal the Declaration of Independence?'
    if (guess === 'trustno1') return 'Welcome Mulder.'
    return 'Wrong password. Check it and try again.'
  }

  function hash (password) {
    var bytes = new TextEncoder()
    return crypto.subtle.importKey('raw', bytes.encode(password), 'PBKDF2', false, ['deriveBits'])
      .then(function (key) {
        return crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: bytes.encode(SALT), iterations: ITERATIONS }, key, 256)
      })
      .then(function (bits) {
        return Array.from(new Uint8Array(bits)).map(function (b) { return ('0' + b.toString(16)).slice(-2) }).join('')
      })
  }

  function unlock () {
    try {
      localStorage.setItem(KEY, JSON.stringify({ hash: PASSWORD_HASH, expires: Date.now() + DAYS * 864e5 }))
      // Reload so page scripts measure the visible page. Keeps the #section in the URL.
      location.reload()
    } catch (e) {
      // Storage is blocked: open this page only.
      root.classList.remove('gate-locked')
      document.getElementById('gate').remove()
      document.title = pageTitle
      window.dispatchEvent(new Event('resize'))
    }
  }

  function show () {
    var gate = document.createElement('div')
    gate.id = 'gate'
    gate.innerHTML = '<form novalidate>' +
      '<h1>Speak friend and enter!</h1>' +
      '<label for="gate-password">Password</label>' +
      '<input id="gate-password" type="password" placeholder=" " autocomplete="current-password" autocapitalize="none" spellcheck="false" aria-describedby="gate-error">' +
      '<p id="gate-error" role="alert"></p>' +
      '<button type="submit">Submit</button>' +
      '</form>'
    document.body.appendChild(gate)
    pageTitle = document.title
    document.title = 'Password'

    var input = gate.querySelector('input')
    var error = gate.querySelector('#gate-error')

    function fail (message) {
      error.innerHTML = ERROR_ICON + '<span>' + message + '</span>'
      input.setAttribute('aria-invalid', 'true')
      input.focus()
      input.select()
    }

    function shake () {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
      var steps = [0, -8, 8, -4, 4, 0].map(function (x) { return { transform: 'translateX(' + x + 'px)' } })
      gate.querySelectorAll('label, input').forEach(function (el) { el.animate(steps, { duration: 320, easing: 'ease-out' }) })
    }

    // The RV crosses the screen 3 seconds after someone tries "friend" or "mellon".
    var rvTimer
    function flyRv () {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
      var rv = new Image()
      rv.id = 'gate-rv'
      rv.alt = ''
      rv.src = 'images/rv.webp'
      clearTimeout(rvTimer)
      rvTimer = setTimeout(function () {
        rv.decode().then(function () {
          gate.appendChild(rv)
          // Shorter trip on a phone, so less time: otherwise it crawls into view.
          var duration = Math.min(2800, Math.max(1300, (innerWidth + rv.offsetWidth) * 1.5))
          rv.animate([
            { transform: 'translate(-100%, 6vh) rotate(-3deg)' },
            { transform: 'translate(100vw, -2vh) rotate(-3deg)' }
          ], { duration: duration, easing: 'linear', fill: 'both' }).onfinish = function () { rv.remove() }
        }).catch(function () {})
      }, 3000)
    }

    input.addEventListener('input', function () {
      error.textContent = ''
      input.removeAttribute('aria-invalid')
    })

    gate.querySelector('form').addEventListener('submit', function (event) {
      event.preventDefault()
      var password = input.value.trim()
      if (!password) return fail('Enter the password.')
      if (!window.crypto || !crypto.subtle) return fail('Open this site with https:// to enter the password.')
      hash(password).then(function (result) {
        if (result === PASSWORD_HASH) unlock()
        else {
          fail(wrongMessage(password.toLowerCase()))
          shake()
          if (isFriend(password.toLowerCase())) flyRv()
        }
      })
    })

    input.focus()
  }

  if (document.body) show()
  else {
    new MutationObserver(function (changes, observer) {
      if (!document.body) return
      observer.disconnect()
      show()
    }).observe(root, { childList: true })
  }
})()
