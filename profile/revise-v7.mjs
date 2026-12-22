#!/usr/bin/env node
/**
 * Revise the approved v7 profile into separate Arabic and English editions.
 *
 *   node profile/revise-v7.mjs <path/to/VARIOUS…v7.html> [outDir]
 *
 * The v7 file is the client-approved design and the source of truth; it is
 * not stored in this repository. This script loads it in Chromium, applies the
 * client's revision notes to v7's own markup (profile/v7-transform.js), and
 * writes, per language, the revised HTML and its PDF. Internal links survive
 * into the PDF as clickable destinations.
 *
 * Needs Playwright with Chromium, resolved locally or from the global install.
 */
import { createRequire } from 'node:module'
import { execSync } from 'node:child_process'
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const ROOT = join(HERE, '..')
const [, , src, outArg] = process.argv
if (!src) { console.error('usage: node profile/revise-v7.mjs <v7.html> [outDir]'); process.exit(1) }
const OUT = resolve(outArg || join(ROOT, 'dist-profile'))
mkdirSync(OUT, { recursive: true })

async function loadPlaywright() {
  try { return createRequire(import.meta.url)('playwright') } catch {}
  const g = execSync('npm root -g').toString().trim()
  return (await import(pathToFileURL(join(g, 'playwright/index.js')).href)).default
}

const imgDir = join(ROOT, 'assets/img')
const dataUri = (mime, buf) => `data:${mime};base64,${buf.toString('base64')}`
/** The 1600px variant if there is one, else the largest the repository has. */
function photoFile(name) {
  const widths = readdirSync(imgDir).map(f => new RegExp(`^${name}-(\\d+)\\.jpg$`).exec(f)).filter(Boolean).map(m => +m[1]).sort((a, b) => a - b)
  if (!widths.length) throw new Error(`no photograph named ${name}`)
  const w = widths.includes(1600) ? 1600 : widths[widths.length - 1]
  return readFileSync(join(imgDir, `${name}-${w}.jpg`))
}
/** A JPEG's pixel size, read from its frame header: the layouts need each photograph's proportions. */
function jpegSize(buf) {
  for (let i = 2; i < buf.length;) {
    if (buf[i] !== 0xff) { i++; continue }
    const m = buf[i + 1]
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) }
    i += 2 + buf.readUInt16BE(i + 2)
  }
  throw new Error('not a JPEG')
}

// The profile is built from the same content files as the website, so the
// two cannot disagree: this is the client's approved copy deck.
const load = async f => import(pathToFileURL(join(ROOT, 'content', f)).href)
const [site, pages, services, projects, clients] = await Promise.all(
  ['site', 'pages', 'services', 'projects', 'clients'].map(f => load(`${f}.mjs`)))

const content = {
  brand: site.brand,
  contact: site.contact,
  workLead: projects.workIntro.lead,
  contactLinks: { whatsapp: site.contact.whatsappHref },
  legal: {
    ar: 'شركة الفعاليات المتنوعة لتنظيم المعارض والمؤتمرات — سجل تجاري 1010960212',
    en: 'Various Events Company for Organizing Exhibitions and Conferences — CR 1010960212',
  },
  about: pages.about, vision: pages.vision, values: pages.values, method: pages.method, why: pages.why,
  eventTypes: services.eventTypes, frameworkAgreements: services.frameworkAgreements,
  solutions: services.solutions, ownerServices: services.ownerServices,
  solutionSpreads: services.solutionSpreads, ownerSpreads: services.ownerSpreads,
  projects: projects.projects, categories: projects.categories,
  clients: clients.clients, clientsLead: clients.clientsIntro.lead,
}
// Every photograph the profile shows: the fixed pages' own, and whatever the
// content names for a kind of event, a spread, a project or one of its parts.
const names = new Set(['cover-photo', 'cover-photo-ext', 'mood-riyadh', 'vision-client', 'mood-city', 'mission-arena', 'work-collage',
  ...[1, 2, 3, 4, 5, 6].map(i => `seq-${i}`)])
for (const e of [...content.eventTypes, content.frameworkAgreements]) for (const n of e.photos) names.add(n)
for (const sp of [...content.solutionSpreads, ...content.ownerSpreads]) for (const n of sp.images) names.add(n)
const shown = x => {
  const f = x.profile || {}
  const own = f.photos || (x.image ? [x.image] : [])
  return [...own, ...((f.gallery || {}).photos || []), ...(f.trophy ? [f.trophy] : [])]
}
for (const p of content.projects) {
  const perPart = (p.profile || {}).pages === 'parts' || ['bands', 'quad'].includes((p.profile || {}).layout)
  if (!perPart) for (const n of shown(p)) names.add(n)
  if (perPart) for (const x of p.parts) for (const n of shown(x)) names.add(n)
}
const files = Object.fromEntries([...names].map(n => [n, photoFile(n)]))
const photos = Object.fromEntries(Object.entries(files).map(([n, buf]) => [n, dataUri('image/jpeg', buf)]))
const sizes = Object.fromEntries(Object.entries(files).map(([n, buf]) => [n, jpegSize(buf)]))

const mime = { png: 'image/png', svg: 'image/svg+xml' }
const logoFiles = new Set(content.clients.flatMap(c => [c.logo, c.logoLight]))
for (const p of content.projects) for (const x of p.parts || []) for (const f of [(x.profile || {}).logo, (x.profile || {}).eventLogo]) logoFiles.add(f)
const logos = Object.fromEntries([...logoFiles].filter(Boolean).map(f => [f,
  dataUri(mime[f.split('.').pop()], readFileSync(join(ROOT, 'assets/clients', f)))]))

const assets = {
  c: content,
  photos,
  sizes,
  logos,
  mark: dataUri('image/svg+xml', readFileSync(join(ROOT, 'assets/logo/mark.svg'))),
}

/**
 * Photographs that dissolve into one another are drawn with CSS masks, and a
 * mask is the one thing here that PDF viewers disagree on: some draw the
 * layers hard-edged, some leave hairlines. So every montage (`data-bake`) is
 * flattened into a single picture — a screenshot of it alone, at twice the
 * page's resolution — and the PDF carries plain pictures only.
 */
const BAKE_SCALE = 2
async function flatten(page) {
  await page.addStyleTag({ content: 'html.baking *{visibility:hidden!important}html.baking [data-baking],html.baking [data-baking] *{visibility:visible!important}' })
  await page.evaluate(() => document.documentElement.classList.add('baking'))
  let n = 0
  for (const el of await page.$$('[data-bake]')) {
    await el.scrollIntoViewIfNeeded()
    const box = await el.evaluate(e => { e.setAttribute('data-baking', '1'); const r = e.getBoundingClientRect(); return [r.left + scrollX, r.top + scrollY, r.width, r.height] })
    if (box.some(v => Math.abs(v - Math.round(v)) > 0.01)) throw new Error(`a montage is not on whole pixels: ${box.join(', ')}`)
    const shot = await el.screenshot({ type: 'jpeg', quality: 90 })
    await el.evaluate((e, src) => {
      e.removeAttribute('data-baking'); e.removeAttribute('data-bake')
      e.innerHTML = `<img src="${src}" alt="" style="position:absolute;left:0;top:0;width:100%;height:100%">`
    }, dataUri('image/jpeg', shot))
    n++
  }
  await page.evaluate(() => document.documentElement.classList.remove('baking'))
  return n
}

const { chromium } = await loadPlaywright()
const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-gpu'] })
const outNames = { ar: 'VARIOUS-Profile-AR-2026-v25', en: 'VARIOUS-Profile-EN-2026-v25' }

for (const lang of ['ar', 'en']) {
  const page = await browser.newPage({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: BAKE_SCALE })
  await page.goto(pathToFileURL(resolve(src)).href, { waitUntil: 'load', timeout: 180000 })
  const tag = await page.addScriptTag({ path: join(HERE, 'v7-transform.js') })
  const result = await page.evaluate(([l, a]) => window.reviseV7(l, a), [lang, assets])
  await tag.evaluate(s => s.remove())     // the delivered HTML carries no script
  await page.evaluate(() => document.fonts.ready)
  await flatten(page)
  if (result.leftovers.length) console.warn(`${lang}: Arabic left untranslated:\n  ` + result.leftovers.join('\n  '))
  const html = '<!DOCTYPE html>' + await page.evaluate(() => document.documentElement.outerHTML)
  writeFileSync(join(OUT, outNames[lang] + '.html'), html)
  const pdf = join(OUT, outNames[lang] + '.pdf')
  await page.pdf({ path: pdf, width: '1280px', height: '720px', printBackground: true, preferCSSPageSize: true })
  console.log(`${outNames[lang]}.pdf — ${result.pages} pages, ${(statSync(pdf).size / 1048576).toFixed(1)} MB`)
  await page.close()
}
await browser.close()
