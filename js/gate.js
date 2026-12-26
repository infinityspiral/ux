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

  var root = document.documentElement
  root.classList.add('gate-locked')

  var style = document.createElement('style')
  style.textContent = [
    '.gate-locked body > :not(#gate) { display: none !important; }',
    '#gate { position: fixed; inset: 0; z-index: 9999; overflow: auto; display: flex; align-items: center; justify-content: center; padding: 24px; box-sizing: border-box; background: var(--ds-color-surface-page, #F1F5E9); color: #000; font: 400 16px/1.5 "Source Sans 3", Arial, sans-serif; text-align: left; }',
    '#gate * { box-sizing: border-box; }',
    '#gate form { width: 100%; max-width: 400px; margin: auto; padding: 32px; background: #FFF; border-radius: 16px; }',
    '#gate h1 { margin: 0 0 24px; padding: 0; color: #000; font: 700 28px/1.2 Arimo, Arial, sans-serif; letter-spacing: -0.02em; text-align: left; }',
    '#gate label { display: block; margin: 0 0 8px; padding: 0; color: #000; font: 700 16px/1.5 "Source Sans 3", Arial, sans-serif; }',
    '#gate input { display: block; width: 100%; height: 48px; margin: 0; padding: 0 16px; border: 1px solid #555; border-radius: 8px; background: #FFF; color: #000; font: 400 16px/1.5 "Source Sans 3", Arial, sans-serif; }',
    '#gate input[aria-invalid="true"] { border-color: #B3261E; }',
    '#gate button { display: block; width: 100%; height: 48px; margin: 24px 0 0; padding: 0 16px; border: 0; border-radius: 8px; background: #1F5C66; color: #FFF; font: 700 16px/1.5 "Source Sans 3", Arial, sans-serif; cursor: pointer; }',
    '#gate button:hover { background: #17464E; }',
    '#gate input:focus-visible, #gate button:focus-visible { outline: 3px solid #1F5C66; outline-offset: 2px; }',
    '#gate-error { display: flex; gap: 8px; margin: 8px 0 0; padding: 0; color: #B3261E; font: 400 16px/1.5 "Source Sans 3", Arial, sans-serif; }',
    '#gate-error:empty { display: none; }',
    '#gate-error svg { flex: none; width: 16px; height: 24px; }',
    // Phones: dock the card at the bottom so the button is in thumb reach.
    '@media (max-width: 600px) { #gate { padding: 0; } #gate form { max-width: none; margin: auto 0 0; padding: 24px 24px 32px; border-radius: 16px 16px 0 0; } }'
  ].join('\n')
  document.head.appendChild(style)

  var ERROR_ICON = '<svg viewBox="0 0 16 24" aria-hidden="true"><circle cx="8" cy="12" r="8" fill="#B3261E"/><path d="M8 7.5v5.5M8 15v2" stroke="#FFF" stroke-width="2"/></svg>'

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
      window.dispatchEvent(new Event('resize'))
    }
  }

  function show () {
    var gate = document.createElement('div')
    gate.id = 'gate'
    gate.innerHTML = '<form novalidate>' +
      '<h1>Christopher Norton</h1>' +
      '<label for="gate-password">Password</label>' +
      '<input id="gate-password" type="password" autocomplete="current-password" autocapitalize="none" spellcheck="false" aria-describedby="gate-error">' +
      '<p id="gate-error" role="alert"></p>' +
      '<button type="submit">View portfolio</button>' +
      '</form>'
    document.body.appendChild(gate)

    var input = gate.querySelector('input')
    var error = gate.querySelector('#gate-error')

    function fail (message) {
      error.innerHTML = ERROR_ICON + '<span>' + message + '</span>'
      input.setAttribute('aria-invalid', 'true')
      input.focus()
      input.select()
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
        else fail('Wrong password. Check it and try again.')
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
