import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { Script } from 'node:vm'

const live = process.argv[2] === 'production'
const output = new URL('../dist/', import.meta.url)
const read = file => readFileSync(new URL(file, output), 'utf8')
const exists = file => existsSync(new URL(file, output))
const home = read('index.html')
const domain = `https://${readFileSync(new URL('../CNAME', import.meta.url), 'utf8').trim()}`
const routes = ['work', 'field-notes', 'blog', 'about', 'unreleased', 'contact', 'privacy', 'release-room', 'vajranet-offline']
const errors = [['404.html', 'Page not found'], ['classic/404.html', 'Quest not found'], ['release-room/404.html', 'Not in this issue']]

assert.ok(exists('Vansh-Sharma.pdf'), 'Résumé is missing')
assert.ok(exists('favicon.svg'), 'Favicon is missing')
const card = readFileSync(new URL('social-card.png', output))
assert.equal(card.readUInt32BE(16), 1200, 'Share card width is incorrect')
assert.equal(card.readUInt32BE(20), 630, 'Share card height is incorrect')
for (const file of ['env.js', 'env.example.js', 'src/App.tsx', 'scripts/check-build.mjs', 'README.md']) {
  assert.ok(!exists(file), `Repository-only file must never ship: ${file}`)
}

for (const file of ['index.html', ...errors.map(([file]) => file), ...routes.map(route => `${route}/index.html`)]) {
  const html = read(file)
  assert.match(html, /id="root"/, `${file} lacks an application mount`)
  const assets = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)]
  assert.ok(assets.length, `${file} has no built assets`)
  for (const [, asset] of assets) assert.ok(exists(asset.slice(1)), `${file} references a missing asset`)
  if (!live) assert.match(html, /name="robots" content="noindex/, `${file} must not be indexed in previews`)
}

for (const [file, title] of errors) {
  const html = read(file)
  assert.ok(html.includes(`<title>${title} | Vansh Sharma</title>`), `${file} has the wrong title`)
  assert.ok(html.includes('name="robots" content="noindex'), `${file} should not be indexed`)
}
assert.ok(read('privacy/index.html').includes('Classic visitor and heart counts'), 'Privacy metadata is missing')
for (const route of ['work', 'field-notes']) {
  assert.deepEqual(readdirSync(new URL(`${route}/`, output)), ['index.html'], `${route} should not have nested pages`)
}

const classic = read('classic/index.html')
assert.ok(classic.includes('Legendary Encounters Conquered'), 'The original Classic layout is missing')
assert.ok(classic.includes('href="../release-room/index.html"'), 'Classic is missing its Release Room link')
assert.ok(classic.includes('href="../Vansh-Sharma.pdf"'), 'Classic is missing its résumé link')
assert.ok(classic.includes('aria-label="Portfolio themes"'), 'Classic is missing its theme navigation')
assert.ok(classic.includes('name="robots" content="noindex'), 'Classic is an alternate view and should not be indexed')
assert.ok(!/DEFAULT_GROQ_KEY|countapi\.mileshilliard|api\.web3forms/.test(classic), 'An obsolete browser-side integration shipped')
assert.ok(classic.includes('id="visitor-count"'), 'Classic is missing its visitor count')
assert.doesNotMatch(classic, /PORTFOLIO_COUNTER_DATABASE_URL|postgres(?:ql)?:\/\//)
for (const [, script] of classic.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)) {
  new Script(script, { filename: 'classic/index.html' })
}

const counterSource = classic.match(/\/\* ─── SHARED CLASSIC COUNTS ─── \*\/([\s\S]*?)\n\/\* ─── /)?.[1]
assert.ok(counterSource, 'Classic is missing its shared counter script')
const counterConfig = JSON.parse(read('classic/counter-config.json'))
assert.match(counterConfig.endpoint, /^https:\/\/[a-z]+\.supabase\.co\/rest\/v1\/rpc\/classic_portfolio_counters$/)
if (!counterConfig.publicKey.startsWith('sb_publishable_')) {
  const claims = JSON.parse(Buffer.from(counterConfig.publicKey.split('.')[1], 'base64url').toString())
  assert.equal(claims.role, 'anon', 'Classic may ship only a public Supabase key')
}
const elements = new Map(['like-btn', 'likes-count', 'visitor-count', 'likes-status-msg'].map(id => [id, {}]))
const button = elements.get('like-btn')
let click
button.addEventListener = (_, handler) => { click = handler }
button.classList = { toggle() {} }
button.setAttribute = (name, value) => { button[name] = value }
const storage = new Map()
const requests = []
const context = {
  document: { getElementById: id => elements.get(id) },
  location: { origin: domain },
  localStorage: { getItem: key => storage.get(key), setItem: (key, value) => storage.set(key, value) },
  AbortSignal,
  crypto: { randomUUID: () => 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa' },
  fetch: async (url, options) => {
    if (url === './counter-config.json') return { ok: true, json: async () => counterConfig }
    assert.equal(url, counterConfig.endpoint)
    assert.ok(options.headers.apikey === counterConfig.publicKey)
    const body = JSON.parse(options.body)
    requests.push(body)
    return { ok: true, json: async () => ({ visits: '2', hearts: body.p_heart ? '1' : '0', liked: body.p_heart === true }) }
  },
}
const counterScript = new Script(counterSource)
counterScript.runInNewContext(context)
await new Promise(resolve => setImmediate(resolve))
assert.equal(elements.get('visitor-count').textContent, '2')
await click()
assert.equal(elements.get('likes-count').textContent, '1')
assert.equal(button['aria-pressed'], 'true')
await click()
assert.equal(button['aria-pressed'], 'false')
assert.deepEqual(requests.map(({ p_heart }) => p_heart), [null, true, false])
assert.equal(new Set(requests.map(({ p_browser }) => p_browser)).size, 1)
counterScript.runInNewContext({ ...context, location: { origin: 'https://preview.example' } })
assert.equal(requests.length, 3, 'Preview must not contact the counter endpoint')

const robots = read('robots.txt')
if (live) {
  assert.equal(read('CNAME').trim(), new URL(domain).hostname)
  assert.ok(robots.includes(`Sitemap: ${domain}/sitemap.xml`))
  assert.doesNotMatch(robots, /Disallow: \//)
  assert.ok(home.includes(`rel="canonical" href="${domain}/"`))
  assert.ok(home.includes(`property="og:image" content="${domain}/social-card.png"`))
  assert.ok(home.includes('"@type":"Person"'))
  assert.doesNotMatch(home, /name="robots" content="noindex/)
  assert.ok(read('sitemap.xml').includes(`${domain}/privacy/`))
  for (const [, url] of read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const location = new URL(url)
    assert.equal(location.origin, domain)
    const html = read(`${location.pathname.slice(1)}index.html`)
    assert.ok(html.includes(`rel="canonical" href="${url}"`), `Missing canonical URL for ${url}`)
    assert.doesNotMatch(html, /name="robots" content="noindex/, `Non-indexable sitemap URL: ${url}`)
  }
  for (const asset of readdirSync(new URL('assets/', output))) {
    assert.ok(!asset.endsWith('.map'), `Production source map shipped: ${asset}`)
    if (asset.endsWith('.js')) assert.ok(!read(`assets/${asset}`).includes('sourceMappingURL=data:'), `Inline production source map shipped: ${asset}`)
  }
} else {
  assert.match(robots, /Disallow: \//)
  assert.ok(!exists('sitemap.xml') && !exists('CNAME'), 'Custom-domain files must not ship in preview')
}
console.log(`${live ? 'Production' : 'Preview'} artifact checks passed.`)
