/**
 * Mints a real session for the capture scripts — no browser needed.
 *
 *   node scripts/mint-session.mjs login <email> <password>
 *   node scripts/mint-session.mjs verify <otp>
 *
 * `login` posts /auth/login (emails an OTP) and stashes the user id in
 * .capture-user-id. `verify` posts /auth/verify-login and writes
 * .capture-session.json ({ accessToken, refreshToken, user }) — consumed
 * by capture-app.mjs (ACCESS_TOKEN) and capture-mobile.mjs.
 */
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const API = process.env.API_URL ?? 'https://backend.gitshop.co/api/v1'
const DIR = fileURLToPath(new URL('.', import.meta.url))
/** The backend binds refresh tokens to x-device-fingerprint — persist one
 *  per minted session so verify/refresh/watch all present the same value. */
let FP = `capture-${Date.now().toString(36)}`
try {
  FP = (await readFile(`${DIR}.capture-fp`, 'utf8')).trim()
} catch {
  await writeFile(`${DIR}.capture-fp`, FP)
}

async function post(path, body) {
  const r = await fetch(`${API}${path}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-device-fingerprint': FP },
    body: JSON.stringify(body),
  })
  const j = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error(`${path} → ${r.status} ${j?.message ?? r.statusText}`)
  return j
}

const [, , cmd, ...args] = process.argv

if (cmd === 'login') {
  const [email, password] = args
  // Fresh fingerprint per login — the previous session's binding is dead.
  FP = `capture-${Date.now().toString(36)}`
  await writeFile(`${DIR}.capture-fp`, FP)
  const j = await post('/auth/login', { email, password })
  const userId = j?.data?.user?.id ?? j?.data?.id ?? j?.data?.user_id
  if (!userId) throw new Error(`no user id in login response: ${JSON.stringify(j).slice(0, 400)}`)
  await writeFile(`${DIR}.capture-user-id`, userId)
  console.log('OTP sent — run: node scripts/mint-session.mjs verify <code>')
} else if (cmd === 'verify') {
  const [otp] = args
  const userId = (await readFile(`${DIR}.capture-user-id`, 'utf8')).trim()
  const j = await post('/auth/verify-login', { otp, user_id: userId })
  const session = {
    accessToken: j.data.access_token,
    refreshToken: j.data.refresh_token,
    user: j.data.user,
  }
  await writeFile(`${DIR}.capture-session.json`, JSON.stringify(session, null, 2))
  console.log(`session minted for ${session.user?.email ?? session.user?.username ?? userId}`)
} else if (cmd === 'refresh' || cmd === 'watch') {
  const refresh = async () => {
    const s = JSON.parse(await readFile(`${DIR}.capture-session.json`, 'utf8'))
    const j = await post('/auth/refresh-token', { refresh_token: s.refreshToken })
    s.accessToken = j.data.access_token
    if (j.data.refresh_token) s.refreshToken = j.data.refresh_token
    await writeFile(`${DIR}.capture-session.json`, JSON.stringify(s, null, 2))
    console.log(`[${new Date().toISOString()}] token refreshed`)
  }
  await refresh()
  if (cmd === 'watch') {
    const minutes = Number(args[0] ?? 10)
    setInterval(() => refresh().catch((e) => console.error('refresh failed:', e.message)), minutes * 60_000)
    console.log(`watching — refreshing every ${minutes}m (ctrl+c to stop)`)
  }
} else {
  console.log('usage: mint-session.mjs login <email> <password> | verify <otp> | refresh | watch [minutes]')
}
