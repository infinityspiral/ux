// Sets the site password: node scripts/set-password.js
// Only a hash is written to js/gate.js. Leave the password blank to turn the password screen off.
const crypto = require('crypto')
const fs = require('fs')
const path = require('path')
const readline = require('readline')

const file = path.join(__dirname, '..', 'js', 'gate.js')

function ask (question) {
  return new Promise(resolve => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true })
    process.stdout.write(question)
    rl._writeToOutput = () => {} // don't show the password while typing
    rl.on('SIGINT', () => process.exit(1))
    rl.question('', answer => {
      rl.close()
      process.stdout.write('\n')
      resolve(answer.trim())
    })
  })
}

async function main () {
  const password = await ask('New password (hidden while you type, blank turns it off): ')
  if (await ask('Type it again: ') !== password) {
    console.error('The passwords do not match. Nothing changed.')
    process.exit(1)
  }

  const source = fs.readFileSync(file, 'utf8')
  const salt = source.match(/SALT = ['"](.*?)['"]/)[1]
  const iterations = Number(source.match(/ITERATIONS = (\d+)/)[1])
  const hash = password && crypto.pbkdf2Sync(password, salt, iterations, 32, 'sha256').toString('hex')

  fs.writeFileSync(file, source.replace(/PASSWORD_HASH = (['"]).*?\1/, `PASSWORD_HASH = '${hash}'`))
  console.log(hash ? 'Password saved to js/gate.js. Commit and push to make it live.' : 'Password screen is off.')
}

main()
