/* ─────────────────────────────────────────────────────────────────────────
   Builds the printed profile from the client's approved copy deck, on v7's
   own page designs.

   Runs inside Chromium against the v7 file. Every page keeps v7's styles:
   pages that exist in v7 are re-worded in place, and pages v7 has no
   counterpart for (service lists, project pages, chapter dividers) are
   clones of the v7 page closest to them, filled with the deck's words.
   Nothing here carries v7 wording: all copy comes in through `A.c`, which is
   the same content the website is built from. Photographs come in through
   `A.photos`, with their pixel sizes in `A.sizes` so a layout can follow a
   photograph's proportions.

   window.reviseV7(lang, A) → turns the open document into one edition.
   ───────────────────────────────────────────────────────────────────────── */
(function () {
  'use strict'

  // The networks' own marks, as filled glyphs on a 24px grid.
  const ICONS = {
    instagram: 'M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z',
    x: 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z',
    linkedin: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
    youtube: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
    tiktok: 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z',
  }

  const INDIC = /[٠-٩]/g
  const western = s => s.replace(INDIC, d => String(d.charCodeAt(0) - 0x0660))
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  const st = (el, k) => (el.getAttribute('style') || '').includes(k)
  const $ = (root, sel) => root.querySelector(sel)
  const html = s => { const t = document.createElement('template'); t.innerHTML = s.trim(); return t.content.firstElementChild }
  const keep = el => { el.setAttribute('data-keep-fs', '1'); return el }
  const headOf = page => [...page.querySelectorAll('span')].find(x => /font-size:\s*36px/.test(x.getAttribute('style') || ''))
  const bigOf = page => [...page.querySelectorAll('div')].find(d => !d.children.length && /font-size:(3[6-9]|4\d)px/.test(d.getAttribute('style') || ''))

  window.reviseV7 = function (lang, A) {
    const EN = lang === 'en'
    const C = A.c
    const L = o => (o == null ? '' : typeof o === 'string' ? o : o[lang])
    const dir = EN ? 'ltr' : 'rtl'
    const start = EN ? 'left' : 'right'
    const v7 = [...document.querySelectorAll('.page')]
    if (v7.length !== 35) throw new Error('expected the 35-page v7, found ' + v7.length)
    const P = n => v7[n - 1]
    const body = document.body
    const splitTitle = t => { const i = t.indexOf(' — '); return i < 0 ? { head: '', rest: t } : { head: t.slice(0, i), rest: t.slice(i + 3) } }
    if (EN) document.documentElement.lang = 'en'

    // Rail dot styles, read from v7 itself before anything is touched.
    const railOf = p => p.querySelector(':scope > div[style*="left:28px;top:106px"]')
    const dotStyles = {}
    for (const p of v7) {
      const rail = railOf(p); if (!rail) continue
      const theme = p.classList.contains('light') ? 'light' : 'dark'
      const kids = [...rail.children], m = kids.findIndex(k => k.querySelector('img'))
      dotStyles[theme] = dotStyles[theme] || {}
      if (m > 0) dotStyles[theme].done = kids[0].getAttribute('style')
      if (m < kids.length - 1) dotStyles[theme].todo = kids[kids.length - 1].getAttribute('style')
    }
    const markSpan = railOf(P(1)).querySelector('span:has(img)').cloneNode(true)

    // Section header: the page's own language leads, the other trails.
    // One language per edition: the title in the edition's language, no
    // translated eyebrow beside it; the English edition reads left to right.
    const setHeader = (page, ar, en) => {
      const t = headOf(page)
      t.textContent = EN ? en : ar
      if (t.nextElementSibling) t.nextElementSibling.remove()
      if (EN) {
        t.style.direction = 'ltr'
        const row = t.parentElement; row.style.direction = 'ltr'
        const wrap = row.parentElement; wrap.style.textAlign = 'left'
        const pos = wrap.parentElement
        pos.setAttribute('data-hdr', '1')
        if (pos.style.right && !pos.style.left) { pos.style.left = pos.style.right; pos.style.right = 'auto' }
      }
    }
    const dropLogo = p => p.querySelectorAll(':scope > div[style*="top:54px"][style*="z-index:9"]').forEach(d => d.remove())
    const end = EN ? 'right' : 'left'
    const ratio = n => { const z = A.sizes[n]; if (!z) throw new Error('no photograph named ' + n); return z.w / z.h }
    const NAVY = '#0f1b28'

    /* ── Shards: the mark's own four chevrons, set large and translucent.
       Each chevron is drawn as its two arms, a shade apart, so a piece reads
       as a facet; a thin outline keeps its edge on any photograph. ─────── */
    const CHEV = [
      [[279.7, 373.8], [287.9, 387.5], [347.2, 345.9], [411.8, 378.6], [417.9, 363.8], [345.1, 317.9]],
      [[358.6, 242.5], [293.9, 209.8], [287.8, 224.6], [360.6, 270.6], [426.0, 214.6], [417.9, 200.9]],
      [[373.0, 302.2], [455.1, 391.6], [468.8, 383.5], [401.0, 300.2], [433.7, 235.5], [419.0, 229.4]],
      [[239.9, 204.9], [307.7, 288.2], [275.0, 352.9], [289.8, 359.0], [335.7, 286.2], [253.6, 196.8]],
    ]
    const ARMS = [[[0, 1, 2, 5], [2, 3, 4, 5]], [[0, 1, 2, 3], [3, 4, 5, 0]], [[0, 1, 2, 3], [3, 4, 5, 0]], [[0, 1, 4, 5], [1, 2, 3, 4]]]
    const MID = [[349, 355], [357, 236], [421, 310], [288, 278]]           // each chevron's own centre
    // pieces: [chevron, x, y, scale, fill alpha, outline alpha] — x, y place the chevron's centre;
    // `mirror` reflects the whole composition for the left-to-right edition
    const shards = (w, h, pieces, mirror = false) => {
      const at = (c, pt, x, y, k) => { const X = (pt[0] - MID[c][0]) * k + x; return `${(mirror ? w - X : X).toFixed(1)},${((pt[1] - MID[c][1]) * k + y).toFixed(1)}` }
      return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="position:absolute;left:0;top:0;pointer-events:none">${pieces.map(([c, x, y, k, fill, line]) =>
        ARMS[c].map((arm, i) => `<polygon points="${arm.map(j => at(c, CHEV[c][j], x, y, k)).join(' ')}" fill="rgba(255,255,255,${(fill * (i ? 0.55 : 1)).toFixed(3)})"/>`).join('') +
        (line ? `<polygon points="${CHEV[c].map(pt => at(c, pt, x, y, k)).join(' ')}" fill="none" stroke="rgba(255,255,255,${line})" stroke-width="1"/>` : '')).join('')}</svg>`
    }

    /* ── Photographs. A frame takes one photograph or several. Several are a
       montage: each photograph dissolves into the next along a soft seam that
       leans a little, as the mark's chevrons do — no gaps, no frames, and no
       picture set on top of another. A layout is a tree of layers in the
       frame's own pixels: a layer fades in over what lies beneath it on the
       sides it names, and a group of layers fades in as one. `flip` mirrors a
       layout so the first photograph leads from the reading side. ────────── */
    const rad = d => d * Math.PI / 180
    const SIDE = { top: 180, right: 270, bottom: 0, left: 90 }
    const TILT = { row: -5, col: 8 }                     // the lean of a seam between rows, and of one between columns
    // how far a seam's dissolve reaches either side of its centre line
    const reach = (len, tilt, F) => Math.ceil((len * Math.sin(rad(Math.abs(tilt))) + F) / (2 * Math.cos(rad(tilt))))
    const picture = (n, pos) => `<img src="${A.photos[n]}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${pos || '50% 50%'}">`
    // A dissolve eases in and out rather than running straight, so the stretch where
    // two photographs show at once is short and neither reads as a ghost of the other.
    const EASE = [[0, 0], [0.2, 0.104], [0.4, 0.352], [0.6, 0.648], [0.8, 0.896], [1, 1]]
    const ramp = (from, F, rise = true) => EASE.map(([t, v]) => `rgba(0,0,0,${rise ? v : 1 - v}) ${(from + t * F).toFixed(1)}px`).join(',')
    const fadeCss = (side, tilt, F, w, h, flip) => {
      const S = (side === 'top' || side === 'bottom' ? w : h) * Math.sin(rad(Math.abs(tilt))), a = SIDE[side] + tilt
      const g = `linear-gradient(${flip ? 360 - a : a}deg,${ramp(S, F)})`
      return `-webkit-mask-image:${g};mask-image:${g}`
    }
    const layer = (node, PW, flip, names, pos) => {
      let [x, y, w, h] = node.box
      if (flip) x = PW - x - w
      const masks = (node.fade || []).map(([side, tilt, F]) => fadeCss(side, tilt, F, w, h, flip))
      let inner = node.kids ? node.kids.map(k => layer(k, w, flip, names, pos)).join('') : picture(names[node.photo], pos[node.photo])
      for (const m of masks.slice(1)) inner = `<div style="position:absolute;inset:0;${m}">${inner}</div>`
      return `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;overflow:hidden;${masks[0] || ''}">${inner}</div>`
    }
    // two layers one above the other, meeting along a seam at Y — and two side by side, meeting at X
    const rows = (W, H, Y, upper, lower, F = 110, tilt = TILT.row) => { const k = reach(W, tilt, F)
      return [{ ...upper, box: [0, 0, W, Y + k] }, { ...lower, box: [0, Y - k, W, H - Y + k], fade: [['top', tilt, F]] }] }
    const cols = (W, H, X, first, second, F = 100, tilt = TILT.col) => { const k = reach(H, tilt, F)
      return [{ ...first, box: [0, 0, X + k, H] }, { ...second, box: [X - k, 0, W - X + k, H], fade: [['left', tilt, F]] }] }
    // Each layout gives its layers and, for captions, the plain box each photograph leads in.
    const MONTAGE = {
      one: (W, H) => ({ layers: [{ photo: 0, box: [0, 0, W, H] }], boxes: [[0, 0, W, H]] }),
      // one above the other
      duo: (W, H, o) => { const Y = Math.round(H * (o.split || 0.5))
        return { layers: rows(W, H, Y, { photo: 0 }, { photo: 1 }, o.feather || 120), boxes: [[0, 0, W, Y], [0, Y, W, H - Y]] } },
      // side by side
      pair: (W, H, o) => { const X = Math.round(W * (o.split || 0.5))
        return { layers: cols(W, H, X, { photo: 0 }, { photo: 1 }, o.feather || 120), boxes: [[0, 0, X, H], [X, 0, W - X, H]] } },
      // one across the frame, the second rising softly out of its outer lower corner
      corner: (W, H, o) => { const [w, h] = o.inset || [340, 400], F = o.feather || 90
        return { layers: [{ photo: 0, box: [0, 0, W, H] }, { photo: 1, box: [W - w, H - h, w, h], fade: [['top', TILT.row, F], ['left', TILT.col, F]] }],
          boxes: [[0, 0, W, H], [W - w, H - h, w, h]] } },
      // three bands
      bands: (W, H) => { const F = 90, k = reach(W, TILT.row, F), Y1 = Math.round(H / 3), Y2 = Math.round(2 * H / 3), f = [['top', TILT.row, F]]
        return { layers: [{ photo: 0, box: [0, 0, W, Y1 + k] }, { photo: 1, box: [0, Y1 - k, W, Y2 - Y1 + 2 * k], fade: f }, { photo: 2, box: [0, Y2 - k, W, H - Y2 + k], fade: f }],
          boxes: [[0, 0, W, Y1], [0, Y1, W, Y2 - Y1], [0, Y2, W, H - Y2]] } },
      // one leading photograph over two
      hero2: (W, H, o) => { const Y = o.hero || 400, [a, b] = o.split || [1, 1], X = Math.round(W * a / (a + b)), F = o.feather || 110, k = reach(W, TILT.row, F), h = H - Y + k
        return { layers: [{ photo: 0, box: [0, 0, W, Y + k] }, { box: [0, Y - k, W, h], fade: [['top', TILT.row, F]], kids: cols(W, h, X, { photo: 1 }, { photo: 2 }, 90) }],
          boxes: [[0, 0, W, Y], [0, Y, X, H - Y], [X, Y, W - X, H - Y]] } },
      // one leading photograph over three
      hero3: (W, H, o) => { const Y = o.hero || 420, F = 110, k = reach(W, TILT.row, F), h = H - Y + k, t = Math.round(W / 3), G = 64, g = reach(h, TILT.col, G), f = [['left', TILT.col, G]]
        return { layers: [{ photo: 0, box: [0, 0, W, Y + k] }, { box: [0, Y - k, W, h], fade: [['top', TILT.row, F]], kids: [
          { photo: 1, box: [0, 0, t + g, h] }, { photo: 2, box: [t - g, 0, t + 2 * g, h], fade: f }, { photo: 3, box: [2 * t - g, 0, W - 2 * t + g, h], fade: f }] }],
          boxes: [[0, 0, W, Y], [0, Y, t, H - Y], [t, Y, t, H - Y], [2 * t, Y, W - 2 * t, H - Y]] } },
      // two tall over two wide
      quad: (W, H, o) => { const Y = o.hero || 470, X1 = Math.round(W / 2), X2 = Math.round(W * 0.58), F = 100, k = reach(W, TILT.row, F)
        return { layers: [{ box: [0, 0, W, Y + k], kids: cols(W, Y + k, X1, { photo: 0 }, { photo: 1 }, 90) },
          { box: [0, Y - k, W, H - Y + k], fade: [['top', TILT.row, F]], kids: cols(W, H - Y + k, X2, { photo: 2 }, { photo: 3 }, 80) }],
          boxes: [[0, 0, X1, Y], [X1, 0, W - X1, Y], [0, Y, X2, H - Y], [X2, Y, W - X2, H - Y]] } },
      // one large beside two, for the full-width gallery pages
      big2: (W, H, o) => { const X = Math.round(W * (o.split || 0.6)), F = 150, k = reach(H, TILT.col, F), w = W - X + k, Y = Math.round(H / 2)
        return { layers: [{ photo: 0, box: [0, 0, X + k, H] }, { box: [X - k, 0, w, H], fade: [['left', TILT.col, F]], kids: rows(w, H, Y, { photo: 1 }, { photo: 2 }, 90) }],
          boxes: [[0, 0, X, H], [X, 0, W - X, Y], [X, Y, W - X, H - Y]] } },
    }
    MONTAGE.stack2 = MONTAGE.duo; MONTAGE.cols2 = MONTAGE.pair
    const capPill = (t, at) => `<div data-keep-fs="1" style="position:absolute;${at};display:flex;align-items:center;gap:9px;padding:6px 13px;background:rgba(15,27,40,.86);color:#ffffff;font-size:15px;font-weight:600;line-height:1.3;white-space:nowrap;direction:${dir}"><span style="width:14px;height:3px;background:linear-gradient(90deg,#afda68,#457a2e)"></span>${esc(t)}</div>`
    // A montage in a W × H frame. A caption sits inside its own photograph, clear of
    // the seams: at the page's outer edge when the photograph spans the frame and
    // centred when it does not; at its foot, or above the seam where another
    // photograph dissolves in beneath it — and in a column of bands, at each band's head.
    // Several photographs are flattened into one picture before the PDF is written
    // (revise-v7.mjs does it, from `data-bake`): a CSS mask does not survive every PDF
    // viewer, a plain picture does. What is flattened always stands on an opaque ground.
    const bake = (inner, ground = NAVY) => `<div data-bake="1" style="position:absolute;inset:0;overflow:hidden;background:${ground}">${inner}</div>`
    const montage = (kind, W, H, names, o = {}, flip = false, captions = [], capSide = 'right', edgePad = 14) => {
      const m = MONTAGE[kind](W, H, o)
      const caps = captions.map((c, i) => {
        if (!c) return ''
        let [x, y, w, h] = m.boxes[i]
        if (flip) x = W - x - w
        const across = w > W - 4 ? `${capSide}:${edgePad}px` : 'left:50%;transform:translateX(-50%)'
        const down = kind === 'bands' ? 'top:30px' : `bottom:${y + h < H - 4 ? 84 : 14}px`
        return `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px">${capPill(c, `${down};${across}`)}</div>`
      }).join('')
      const layers = m.layers.map(l => layer(l, W, flip, names, o.pos || [])).join('')
      return (m.layers.length > 1 && o.bake !== false ? bake(layers) : layers) + caps
    }
    // A photograph shown whole on a field: its upper and lower edges dissolve into the field.
    const afloat = (n, [x, y, w, h], pos, F = 64) => {
      const g = `linear-gradient(180deg,${ramp(0, F)},${ramp(h - F, F, false)})`
      return `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;overflow:hidden;-webkit-mask-image:${g};mask-image:${g}">${picture(n, pos)}</div>`
    }

    /* ── Cover ─────────────────────────────────────────────────────────── */
    const COVER_SHARDS = [
      [3, -95, 246, 5.2, 0.14, 0.46], [0, 477, 857, 4.4, 0.12, 0.42], [1, 650, -114, 3.6, 0.10, 0.38],
      [2, 1357, 531, 6.4, 0.07, 0.30], [3, 1048, 608, 2.6, 0.09, 0.34], [1, 1095, -29, 1.7, 0.10, 0.36],
    ]
    // the Arabic cover keeps them off the two visitors and off the title, its line and the page number
    const COVER_SHARDS_AR = [
      [3, -178, 246, 5.2, 0.14, 0.46], [0, 477, 857, 4.4, 0.12, 0.42], [1, 650, -114, 3.6, 0.10, 0.38],
      [2, 1532, 700, 6.4, 0.07, 0.30], [3, 820, 640, 2.2, 0.09, 0.34], [1, 1095, -29, 1.7, 0.10, 0.36],
    ]
    {
      const box = $(P(1), ':scope > div[style*="right:72px;top:190px"]')
      const [eyebrow, title, nameEn, tagBox] = box.children
      eyebrow.classList.remove('lt'); eyebrow.textContent = EN ? 'COMPANY PROFILE — 2026' : 'الملف التعريفي — 2026'
      title.innerHTML = EN ? 'VARIOUS<br>Exhibitions &amp; Conferences' : 'فاريوس<br>لتنظيم المعارض والمؤتمرات'
      title.style.fontSize = (EN ? 56 : 60) + 'px'
      // The client's photograph, with the two visitors clear of the title: on the
      // right in the left-to-right edition, where the photograph is nearly whole;
      // on the left in the Arabic one, where the scene carries on to the right
      // beneath the title — that stretch is an outpainted continuation of the
      // photograph, softened, and navy rises over it from the title's side.
      const bg = $(P(1), ':scope > div[style*="position:absolute;inset:0"]')
      const AR_COVER = { scale: 0.64, from: 1060, top: -14 }              // page px per pixel of the 2000-pixel photograph; its x at the page's left edge
      bg.innerHTML = `<div style="position:absolute;inset:0;overflow:hidden;background:${NAVY}">
        ${EN
          ? `<img src="${A.photos['cover-photo']}" style="position:absolute;left:-28px;top:-38px;width:1364px;height:auto;max-width:none">`
          : `<img src="${A.photos['cover-photo-ext']}" style="position:absolute;left:${Math.round((900 - AR_COVER.from) * AR_COVER.scale)}px;top:${AR_COVER.top}px;width:${Math.round(2100 * AR_COVER.scale)}px;height:auto;max-width:none">`}
        <div style="position:absolute;inset:0;background:${EN
          ? `linear-gradient(90deg,rgba(15,27,40,.92) 0%,rgba(15,27,40,.84) 24%,rgba(15,27,40,.52) 44%,rgba(15,27,40,.14) 62%,rgba(15,27,40,.10) 100%)`
          : `linear-gradient(90deg,rgba(15,27,40,.10) 0%,rgba(15,27,40,.08) 37%,rgba(15,27,40,.50) 45%,rgba(15,27,40,.80) 54%,rgba(15,27,40,.89) 66%,rgba(15,27,40,.94) 100%)`}"></div>
        <div style="position:absolute;inset:0;background:linear-gradient(0deg,rgba(15,27,40,.74) 0%,rgba(15,27,40,0) 32%)"></div>
        ${shards(1280, 720, EN ? COVER_SHARDS : COVER_SHARDS_AR, EN)}</div>`
      box.style.top = '226px'
      eyebrow.style.position = 'absolute'; eyebrow.style.top = '-150px'; eyebrow.style[start] = '0'; eyebrow.style.whiteSpace = 'nowrap'
      if (EN) {
        box.style.direction = 'ltr'; eyebrow.style.direction = 'ltr'
        // the page number moves to the title's side, off the photograph
        const foot = $(P(1), ':scope > div[style*="bottom:50px"][style*="display:flex"]')
        foot.setAttribute('style', foot.getAttribute('style').replace('right:72px', 'left:72px'))
        // Left to right: the title block on the left, the logo on the right.
        box.style.left = '72px'; box.style.right = 'auto'
        const lg = $(P(1), ':scope > div[style*="top:54px"][style*="z-index:9"]')
        lg.style.left = 'auto'; lg.style.right = '64px'; lg.style.display = 'flex'; lg.style.justifyContent = 'flex-end'
      }
      nameEn.remove()
      tagBox.children[1].textContent = L(C.brand.tagline)
      tagBox.children[2].remove()
    }

    /* ── Who we are: one page, the copy deck's two paragraphs ─────────── */
    {
      const pg = P(5)
      setHeader(pg, 'من نحن', 'Who We Are')
      const box = $(pg, ':scope > div[style*="top:184px;right:72px;width:600px"]')
      keep(box); box.style.width = '640px'
      const [text, twin] = box.children
      text.innerHTML = C.about.body.map(L).join('<br><br>')
      text.style.fontSize = (EN ? 22 : 26) + 'px'; text.style.lineHeight = EN ? '1.65' : '1.9'
      if (EN) { text.style.direction = 'ltr'; text.style.textAlign = 'left' }
      twin.remove()
    }

    /* ── Vision, Mission ──────────────────────────────────────────────── */
    const textPage = (pg, ar, en, text, size, wide) => {
      setHeader(pg, ar, en)
      const big = bigOf(pg)
      big.textContent = L(text)
      big.nextElementSibling.remove()
      big.style.fontSize = size + 'px'; big.style.lineHeight = '1.5'
      if (EN) { big.style.direction = 'ltr'; big.style.textAlign = 'left' }
      if (wide) { big.parentElement.style.maxWidth = wide + 'px'; big.parentElement.parentElement.style.width = wide + 'px' }
      keep(big.parentElement)
      return big
    }
    const visionBig = textPage(P(7), 'رؤيتنا', 'Our Vision', C.vision.visionItem.text, EN ? 26 : 31, 440)
    {
      // "Vision 2030" never breaks across lines, and the closing clause stands apart.
      const big = visionBig, vt = L(C.vision.visionItem.text), at = vt.indexOf(EN ? ' and to be' : ' وأن نكون')
      const nb = t => esc(t).replace(/(رؤية 2030|Vision 2030)/, '<span style="white-space:nowrap">$1</span>')
      big.style.fontWeight = '500'
      big.innerHTML = at > 0 ? `${nb(vt.slice(0, at))}<span style="display:block;margin-top:20px;font-weight:700;color:#457a2e">${nb(vt.slice(at + 1))}</span>` : nb(vt)
    }
    {
      // The vision's window shows the photograph the client attached for this page.
      const im = $(P(7), ':scope > div[style*="right:-400px"] svg image')
      im.setAttribute('href', A.photos['vision-client']); im.removeAttribute('xlink:href')
    }
    {
      // The mission is set over a venue we lit, navy rising from the reading side.
      const pg = P(8)
      const box = textPage(pg, 'رسالتنا', 'Our Mission', C.vision.missionItem.text, EN ? 34 : 40, 640).parentElement.parentElement
      $(pg, ':scope > div[style*="bottom:-280px;left:-220px"]').remove()
      $(pg, ':scope > div[style*="top:-170px;right:-240px"]').after(html(`<div style="position:absolute;inset:0;overflow:hidden">
        <img src="${A.photos['mission-arena']}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${EN ? '70% 50%' : '30% 50%'}">
        <div style="position:absolute;inset:0;background:linear-gradient(${EN ? 90 : 270}deg,${NAVY} 0%,rgba(15,27,40,.94) 38%,rgba(15,27,40,.55) 66%,rgba(15,27,40,.20) 100%)"></div>
        <div style="position:absolute;inset:0;background:linear-gradient(0deg,rgba(15,27,40,.80) 0%,rgba(15,27,40,0) 26%,rgba(15,27,40,0) 76%,rgba(15,27,40,.70) 100%)"></div></div>`))
      box.style.top = '214px'; box.style[start] = '72px'; box.style[end] = 'auto'
    }

    /* ── Values: five cards ───────────────────────────────────────────── */
    {
      const pg = P(9)
      setHeader(pg, 'قيمنا', 'Our Values')
      const grid = $(pg, ':scope > div[style*="grid-template-columns:1fr 1fr"]')
      keep(grid)
      grid.style.gridTemplateColumns = 'repeat(6,1fr)'
      grid.style.direction = dir
      grid.innerHTML = C.values.items.map((v, i) => `<div style="grid-column:span ${i < 3 ? 2 : 3};background:#152433;padding:24px 28px;display:flex;flex-direction:column;direction:${dir};text-align:${start}">
        <div style="display:flex;align-items:center;gap:14px"><span style="font-size:26px;font-weight:700;color:#afda68">${String(i + 1).padStart(2, '0')}</span><span style="font-size:32px;font-weight:700;color:#ffffff">${esc(L(v.title))}</span></div>
        <div style="font-size:21px;line-height:1.65;color:rgba(255,255,255,.88);margin-top:14px">${esc(L(v.text))}</div></div>`).join('')
    }

    /* ── Services, solutions, owner services ──────────────────────────────
       Three kinds of page, each in v7's own vocabulary: the kinds of event
       as a mosaic of our work (the cover's collage), the solutions as a map
       (the contents grid), and then two related groups to a page beside a
       photograph cut with v7's chevron (the project pages). ───────────── */
    const svcTpl = P(10)
    const svcBody = pg => $(pg, ':scope > div[style*="top:184px;right:72px;left:72px;display:flex"]')
    // One pictogram per group, drawn on a 24px grid in a single line weight.
    const GLYPH = {
      planning: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
      'project-management': '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.5h6V4M8.5 13l2.5 2.5 4.5-5"/>',
      design: '<path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4"/>',
      engineering: '<path d="M4 20V6l14 14zM8 16v-3l3 3z"/>',
      fabrication: '<path d="M4 16a8 8 0 0 1 16 0M3 16h18v2.5H3zM10 8.3V12M14 8.3V12"/>',
      venue: '<path d="M12 4L3 20h18zM12 4v16M9 20l3-6 3 6"/>',
      avl: '<path d="M4 10v4h3l5 4V6l-5 4zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
      technology: '<rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>',
      agenda: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4M8 14h3M8 17h6"/>',
      protocol: '<path d="M6 21V4M6 5h11l-2.5 4 2.5 4H6"/>',
      crowd: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.3"/><path d="M16 14.2c2.9.3 5 2.6 5 5.8"/>',
      hospitality: '<path d="M5 8h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h2a2.5 2.5 0 0 1 0 5h-2M8 3v2M12 3v2"/>',
      advertising: '<path d="M4 10v4l3 .5V9.5zM7 9.5L18 5v14L7 14.5M9 15l1 5h2.5l-1-4.2"/>',
      documentation: '<path d="M4 8h3.5L9 5.5h6L16.5 8H20v11H4z"/><circle cx="12" cy="13" r="3.3"/>',
      'show-planning': '<rect x="4" y="4" width="16" height="16" rx="1.5"/><path d="M4 11h9M13 4v16M13 15h7"/>',
      stands: '<path d="M4 20V8l8-4 8 4v12M4 12h16M9 20v-5h6v5"/>',
      infrastructure: '<path d="M13 3L5 13.5h6L10 21l9-11h-6z"/>',
      identity: '<path d="M7 9V4h10v5M7 17H4.5V9h15v8H17"/><rect x="7" y="14" width="10" height="6"/>',
      visitors: '<rect x="6" y="6" width="12" height="15" rx="2"/><path d="M10 6V3h4v3"/><circle cx="12" cy="12" r="2.2"/><path d="M9 17.5h6"/>',
      exhibitors: '<rect x="3.5" y="8" width="17" height="11" rx="2"/><path d="M9 8V5.5h6V8M3.5 13h17"/>',
      operations: '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
      closing: '<path d="M4 4v16h16M8 16v-4M12 16V8M16 16v-6"/>',
      framework: '<path d="M7 3h8l4 4v14H7zM15 3v4h4M10 12h6M10 16h4"/>',
    }
    const glyph = (id, color, size) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="${color}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" style="flex:none">${GLYPH[id] || ''}</svg>`
    // A light v7 page turned to the navy ground, the way the dividers are.
    const toNavy = pg => {
      pg.classList.remove('light'); pg.style.background = '#0f1b28'
      const wm = $(pg, ':scope > div[style*="top:-170px;right:-240px"]')
      wm.setAttribute('style', wm.getAttribute('style').replace(/color:#[0-9a-f]+/, 'color:#ffffff').replace(/opacity:0\.0\d+/, 'opacity:0.035'))
      headOf(pg).style.color = '#ffffff'
      const rule = headOf(pg).parentElement.nextElementSibling
      if (rule) rule.style.background = 'rgba(255,255,255,.16)'
      for (const f of pg.querySelectorAll(':scope > div[style*="bottom:50px"] span')) f.style.color = 'rgba(255,255,255,.55)'
    }

    // Part one — the kinds of event, each on photographs of ones we delivered.
    // A kind with several photographs shows them as slices of its tile.
    const partOne = (() => {
      const pg = svcTpl.cloneNode(true)
      const box = keep(svcBody(pg))
      // 1136px in four columns of 275px with 12px gutters: a tile is 275px wide, or 562px across two — whole pixels
      box.setAttribute('style', `position:absolute;top:152px;right:72px;left:72px;height:488px;display:grid;grid-template-columns:repeat(4,275px);grid-template-rows:238px 238px;gap:12px;direction:${dir}`)
      const span = [6, 3, 3, 3, 3, 3, 3]
      const tileW = n => (n === 6 ? 562 : 275)
      // photographs side by side in one tile, each dissolving into the next
      const strip = (names, W, H, pos) => { const n = names.length, F = n > 2 ? 60 : 90, k = reach(H, TILT.col, F)
        return names.map((nm, i) => { const x0 = Math.round(W * i / n), x1 = Math.round(W * (i + 1) / n)
          return layer({ photo: i, box: [i ? x0 - k : 0, 0, (i ? k : 0) + (x1 - x0) + (i < n - 1 ? k : 0), H], fade: i ? [['left', TILT.col, F]] : [] }, W, false, names, pos) }).join('') }
      const POS = { 'svc-festivals': '50% 30%', 'svc-meetings': '50% 40%', 'svc-framework': '50% 60%', 'svc-conferences': '50% 45%', 'svc-exhibitions-4': '40% 50%' }
      box.innerHTML = [...C.eventTypes, C.frameworkAgreements].map((e, i) => `<div style="position:relative;overflow:hidden;background:${NAVY};grid-column:span ${span[i] / 3}">
        <div style="position:absolute;inset:0;direction:ltr">${e.photos.length > 1 ? bake(strip(e.photos, tileW(span[i]), 238, e.photos.map(n => POS[n]))) : picture(e.photos[0], POS[e.photos[0]])}</div>
        <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(15,27,40,.05) 0%,rgba(15,27,40,.12) 45%,rgba(15,27,40,.92) 100%)"></div>
        <div style="position:absolute;${start}:20px;${end}:20px;bottom:18px;text-align:${start}">
          <span style="display:block;width:40px;height:4px;background:linear-gradient(90deg,#afda68,#457a2e);margin-bottom:11px"></span>
          <span style="display:block;font-size:${EN ? 20 : 23}px;font-weight:700;line-height:1.35;color:#ffffff">${esc(L(e.title))}</span></div></div>`).join('')
      body.appendChild(pg)
      setHeader(pg, 'خدماتنا', 'Our Services')
      return pg
    })()

    // Part two opens on a map of the fourteen solutions, in v7's contents grid.
    // Its cells are filled once the page numbers are known.
    const overview = P(2).cloneNode(true)
    body.appendChild(overview)
    setHeader(overview, 'حلولنا', 'Our Solutions')

    // Two groups to a page, light and navy pages alternating with the photograph
    // changing sides, as v7's project pages do. The page number sits under the
    // column at the page's outer margin, so that column stops higher.
    const SPREAD = { photo: 440, gap: 48, top: 148, bottom: 672, aboveNumber: 640 }
    const spreadOf = {}                                    // group id → its page
    // The panel beside a spread. Two photographs share it by their proportions;
    // a single wide one is shown whole on a navy field of shards rather than
    // cropped to the panel's height; a tall one fills it.
    const panel = (sp, navy, side) => {
      const W = SPREAD.photo, [a, b] = sp.images, pos = sp.pos || []
      if (b) {
        const ha = Math.round(Math.min(450, Math.max(270, 720 * (1 / ratio(a)) / (1 / ratio(a) + 1 / ratio(b)))))
        return montage('duo', W, 720, sp.images, { split: ha / 720, feather: 110, pos }, side === 'left')
      }
      if (sp.fit === 'cover' || ratio(a) < 0.8) return picture(a, pos[0])
      const h = Math.round(Math.min(520, Math.max(400, W / ratio(a)))), y = Math.round((720 - h) / 2)
      return bake(shards(W, 720, [[0, 260, 150, 3.2, 0.07, 0.28], [1, 190, 590, 3.2, 0.07, 0.28], [3, 70, 84, 1.4, 0.06, 0.26], [2, 372, 664, 1.4, 0.06, 0.26]]) +
        afloat(a, [0, y, W, h], pos[0]), navy ? '#152433' : NAVY)
    }
    const spreadPage = (sp, groups, k, count, ar, en, navy) => {
      const side = navy ? end : start, other = side === 'left' ? 'right' : 'left', solo = groups.length === 1   // the longest lists get the page to themselves, in two columns
      const K = navy
        ? { ground: '#0f1b28', strong: '#ffffff', body: 'rgba(255,255,255,.88)', line: 'rgba(255,255,255,.18)', muted: 'rgba(255,255,255,.55)', accent: '#afda68' }
        : { ground: '#ffffff', strong: '#0f1b28', body: 'rgba(15,27,40,.88)', line: 'rgba(15,27,40,.16)', muted: 'rgba(15,27,40,.50)', accent: '#457a2e' }
      const pg = svcTpl.cloneNode(true)
      svcBody(pg).remove()
      body.appendChild(pg)
      setHeader(pg, ar, en)
      if (navy) toNavy(pg)
      const head = headOf(pg).closest('div[style*="top:58px"]')
      head.style[side] = SPREAD.photo + SPREAD.gap + 'px'; head.style[other] = '72px'
      headOf(pg).after(html(`<span data-keep-fs="1" style="flex:none;font-size:17px;font-weight:500;color:${K.muted};direction:ltr">${k + 1} / ${count}</span>`))
      const foot = $(pg, ':scope > div[style*="bottom:50px"][style*="display:flex"]')
      if (foot) foot.setAttribute('style', foot.getAttribute('style').replace(/(right|left):72px/, `${other}:72px`))
      pg.appendChild(html(`<div style="position:absolute;${side}:0;top:0;bottom:0;width:${SPREAD.photo}px;z-index:2">
        <div style="position:absolute;inset:0;overflow:hidden;background:${K.ground}">${panel(sp, navy, side)}</div>
        <div style="position:absolute;${other}:-1px;top:0;bottom:0;width:120px;z-index:3"><svg width="120" height="720" viewBox="0 0 120 720" preserveAspectRatio="none"><polygon points="${side === 'left' ? '120,0 120,720 0,720 84,432 34,288 120,0' : '0,0 0,720 120,720 36,432 86,288 0,0'}" fill="${K.ground}"></polygon></svg></div></div>`))
      const mark = `<svg viewBox="0 0 6 10" width="6" height="10" fill="none" stroke="${K.accent}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="flex:none"><path d="${EN ? 'M1 1l4 4-4 4' : 'M5 1L1 5l4 4'}"/></svg>`
      const box = keep(html(`<div style="position:absolute;top:${SPREAD.top}px;${side}:${SPREAD.photo + SPREAD.gap}px;${other}:72px;display:grid;grid-template-columns:${solo ? '1fr' : '1fr 1fr'};gap:0 44px;align-items:start;direction:${dir}"></div>`))
      box.innerHTML = groups.map(g => `<div style="text-align:${start};min-width:0">
        <div style="display:flex;align-items:center;gap:14px;min-height:50px">${glyph(g.id, K.accent, 46)}<span style="font-size:26px;font-weight:700;line-height:1.3;color:${K.strong}">${esc(L(g.title))}</span></div>
        <div style="position:relative;height:1px;background:${K.line};margin:11px 0 15px"><span style="position:absolute;${start}:0;top:-1px;width:46px;height:3px;background:linear-gradient(90deg,#afda68,#457a2e)"></span></div>
        <div data-items="1" style="${solo ? 'column-count:2;column-gap:44px' : ''}">${g.items.map(i => `<div style="display:flex;gap:11px;align-items:baseline;break-inside:avoid;margin-bottom:10px;font-size:20px;line-height:1.42;color:${K.body}">${mark}<span>${esc(L(i))}</span></div>`).join('')}</div></div>`).join('')
      pg.appendChild(box)
      // Lists step down in size together until the column over the page number
      // stops above it and the other clears the foot of the page.
      const rows = [...box.querySelectorAll('[data-items] > div')]
      const cols = [...box.children], outer = navy ? 0 : 1
      const over = () => cols.some((c, i) => c.getBoundingClientRect().bottom - pg.getBoundingClientRect().top > (solo || i === outer ? SPREAD.aboveNumber : SPREAD.bottom))
      for (let fs = 20; over() && fs > (EN ? 15 : 16);) {
        fs -= 0.5
        rows.forEach(r => { r.style.fontSize = fs + 'px'; r.style.marginBottom = Math.max(5, Math.round(fs * 0.55 - 1)) + 'px' })
      }
      groups.forEach(g => { spreadOf[g.id] = pg })
      return pg
    }
    const spreads = (list, groups, ar, en, firstNavy) => list.map((sp, k) =>
      spreadPage(sp, sp.groups.map(id => groups.find(g => g.id === id)), k, list.length, ar, en, (k % 2 === 1) !== firstNavy))
    const solutionPages = spreads(C.solutionSpreads, C.solutions, 'حلولنا', 'Our Solutions', false)
    const ownerPages = spreads(C.ownerSpreads, C.ownerServices, 'خدمات أصحاب المعارض', 'For Exhibition Owners', C.solutionSpreads.length % 2 === 1)

    /* ── How we work: the website's connected path ────────────────────── */
    {
      const mp = P(11)
      setHeader(mp, 'منهجية عملنا', 'How We Work')
      $(mp, ':scope > div[style*="top:186px;right:72px;left:72px"]').remove()
      const Y0 = 150, PITCH = 96, NODE = 58, GAP = PITCH - NODE, n = C.method.steps.length
      const path = keep(html('<div style="position:absolute;inset:0;direction:ltr"></div>'))
      path.innerHTML = C.method.steps.map((s, i) => {
        const top = Y0 + i * PITCH, right = i % 2 === 0, first = i === 0
        const node = `<div style="position:absolute;left:${640 - NODE / 2}px;top:${top}px;width:${NODE}px;height:${NODE}px;border-radius:50%;border:2px solid #afda68;background:${first ? '#afda68' : '#0f1b28'};color:${first ? '#0f1b28' : '#ffffff'};display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:700;z-index:2">${String(i + 1).padStart(2, '0')}</div>`
        const link = i < n - 1
          ? `<svg style="position:absolute;left:630px;top:${top + NODE}px" width="20" height="${GAP}" viewBox="0 0 20 ${GAP}"><line x1="10" y1="0" x2="10" y2="${GAP - 5}" stroke="#afda68" stroke-width="2"/><path d="M4 ${GAP - 12} L10 ${GAP - 4} L16 ${GAP - 12}" fill="none" stroke="#afda68" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>` : ''
        const align = right && EN ? 'left' : 'right'
        const card = `<div style="position:absolute;top:${top - 2}px;${right ? 'right' : 'left'}:72px;width:490px;direction:${dir};text-align:${align}"><div style="font-size:36px;font-weight:700;line-height:1.25;color:#ffffff">${esc(L(s.title))}</div><div style="font-size:22px;line-height:1.5;color:rgba(255,255,255,.86);margin-top:4px">${esc(L(s.text))}</div></div>`
        return node + link + card
      }).join('')
      mp.insertBefore(path, $(mp, ':scope > div[style*="top:54px"], :scope > div[style*="bottom:50px"]'))
    }

    /* ── Why VARIOUS: five reasons and the award ──────────────────────── */
    {
      const wp = P(33)
      setHeader(wp, 'لماذا فاريوس', 'Why VARIOUS')
      const box = $(wp, ':scope > div[style*="top:190px;right:72px;left:72px"]')
      keep(box); box.style.top = '172px'
      box.setAttribute('style', `position:absolute;top:168px;right:72px;left:72px;display:grid;grid-template-columns:repeat(3,1fr);gap:16px;direction:${dir}`)
      const cellCss = `padding:20px 22px 22px;display:flex;flex-direction:column;min-height:206px;box-sizing:border-box;text-align:${start}`
      box.innerHTML = C.why.items.map((w, i) => `<div style="background:#0f1b28;${cellCss}">
        <span style="font-size:22px;font-weight:700;color:#afda68">${String(i + 1).padStart(2, '0')}</span>
        <span style="font-size:24px;font-weight:700;line-height:1.35;color:#ffffff;margin-top:8px">${esc(L(w.title))}</span>
        <span style="font-size:17.5px;line-height:1.55;color:rgba(255,255,255,.86);margin-top:10px">${esc(L(w.text))}</span></div>`).join('') +
        `<div style="background:#0f1b28;box-shadow:inset 0 0 0 2px #afda68;${cellCss}">
          <span style="width:38px;height:38px;border-radius:50%;background:#afda68;color:#0f1b28;display:flex;align-items:center;justify-content:center;font-size:20px">★</span>
          <span style="font-size:24px;font-weight:700;line-height:1.35;color:#ffffff;margin-top:10px">${esc(L(C.why.award.label))}</span>
          <span style="font-size:17.5px;line-height:1.55;color:rgba(255,255,255,.86);margin-top:8px">${esc(L(C.why.award.text))}</span></div>`
      // Everything stays above the page number.
      const base = new Map([...box.querySelectorAll('span')].map(e => [e, parseFloat(getComputedStyle(e).fontSize)]))
      let f = 1
      while (box.getBoundingClientRect().bottom - wp.getBoundingClientRect().top > 648 && f > 0.6) { f *= 0.96; base.forEach((bz, e) => { if (bz < 30 || !e.textContent.includes('★')) e.style.fontSize = (bz * f).toFixed(1) + 'px' }) }
    }

    /* ── Projects: v7's half-photo layout, alternating sides ──────────── */
    const clientName = ar => { const c = C.clients.find(x => x.ar === ar); return c ? L(c) : ar }
    const logoOf = c => c && c.logo && A.logos[c.logo] ? A.logos[c.logo] : ''
    // The client's order: by the size of the project and of the client —
    // government first, then companies.
    const ORDER = ['ministry-of-culture', 'moh-nonprofit-pavilion', 'moe-education-exhibition', 'saso-boulevard-city', 'passports-founding-day',
      'health-endowment-fund', 'investment-forum', 'media-excellence-award', 'tahakom-ceos-meeting', 'tahakom-great-place-to-work',
      'sab-founding-day', 'snood-hotels', 'retal-annual-ceremony', 'obeikan-health', 'btc-networks-black-hat', 'trax',
      'nova-medical', 'sinclair', 'hayat-mall', 'othaim-mall']
    const rank = p => { const i = ORDER.indexOf(p.slug); return i < 0 ? ORDER.length : i }
    const specs = []
    for (const p of [...C.projects].sort((a, b) => rank(a) - rank(b))) {
      const { head } = splitTitle(L(p.title))
      const f = p.profile || {}
      const tags = [...(p.types || []), ...(p.scope || [])].map(L).filter((t, i, a) => a.indexOf(t) === i)
      const base = { slug: p.slug, client: p.client }
      if (f.pages === 'parts') {
        // each part is a project with a page of its own
        for (const part of p.parts) {
          const pf = part.profile || {}, group = pf.group || part.group
          specs.push({ ...base, title: `${head} — ${L(part.title)}`, sub: group ? L(group) : '', text: L(part.text), tags: (part.scope || []).map(L),
            photos: pf.photos || (part.image ? [part.image] : []), layout: pf.layout, opts: pf, captions: (pf.captions || []).map(c => (c ? L(c) : '')),
            logo: pf.logo, eventLogo: pf.eventLogo, trophy: pf.trophy, video: pf.video, award: part.award ? L(part.award) : '', awardBy: pf.awardBy ? L(pf.awardBy) : '' })
        }
      } else {
        // 'bands' and 'quad' pages show a photograph for each part, named on the photograph
        const perPart = ['bands', 'quad'].includes(f.layout)
        const partPhotos = x => (x.profile || {}).photos || [x.image]
        specs.push({ ...base, title: L(p.title), text: L(p.text), tags, layout: f.layout, opts: f, gallery: f.gallery,
          photos: perPart ? p.parts.flatMap(partPhotos) : f.photos || (p.image ? [p.image] : []),
          captions: perPart ? p.parts.flatMap(x => partPhotos(x).map((_, i) => (i ? '' : L(x.title)))) : (f.captions || []).map(c => (c ? L(c) : '')),
          award: p.award ? L(p.award) : '', parts: (p.parts || []).map(x => ({ title: L(x.title), text: !perPart && x.text ? L(x.text) : '' })) })
      }
    }
    const fit = (col, max = 555) => {
      const pc = col.firstElementChild
      const base = new Map([...pc.querySelectorAll('*')].map(e => [e, parseFloat(getComputedStyle(e).fontSize)]))
      let f = 1
      while (pc.offsetHeight > max && f > 0.6) { f *= 0.94; base.forEach((b, e) => { e.style.fontSize = (b * f).toFixed(1) + 'px' }) }
      return f
    }
    // The frame of a project page: 660 × 720, the chevron cutting its inner edge.
    // Layouts are drawn with the page's outer edge on the right and mirrored when
    // the photograph is on the page's left.
    const photoFrame = (s, dark) => {
      const o = s.opts || {}, n = s.photos.length
      const kind = s.layout || (n === 1 ? 'one' : n === 2 ? 'duo' : n === 3 ? 'hero2' : 'hero3')
      if (kind === 'wide') {
        const h = Math.round(Math.max(430, 660 / ratio(s.photos[0]))), y = Math.round((720 - h) / 2)
        return bake(shards(660, 720, [[0, 400, 130, 4.0, 0.07, 0.28], [1, 270, 600, 4.0, 0.07, 0.28], [3, 100, 76, 1.6, 0.06, 0.26], [2, 580, 664, 1.6, 0.06, 0.26]]) +
          afloat(s.photos[0], [0, y, 660, h], (o.pos || [])[0]), dark ? '#152433' : NAVY)
      }
      return montage(kind, 660, 720, s.photos, o, !dark, s.captions || [], dark ? 'right' : 'left', dark ? 14 : 52)
    }
    // The client's logo alone — no plate, no frame; white on the dark pages — and
    // beside it, where the content names one, the logo of the event.
    const logoRow = (s, dark, K, z = 1) => {
      const cl = C.clients.find(x => x.ar === s.client)
      if (!cl) return ''
      const px = n => Math.round(n * z)
      const white = 'brightness(0) invert(1)'
      let src = logoOf(cl), tone = dark ? white : cl.onDark ? 'brightness(0)' : 'none'
      if (s.logo && A.logos[s.logo]) src = A.logos[s.logo], tone = dark ? white : 'none'
      else if (dark && cl.logoLight && A.logos[cl.logoLight]) src = A.logos[cl.logoLight], tone = 'none'
      const ev = s.eventLogo && A.logos[s.eventLogo]
      const client = src
        ? `<img src="${src}" alt="${esc(clientName(s.client))}" style="max-width:${px(ev ? 220 : 290)}px;max-height:${px(ev ? 88 : 96)}px;object-fit:contain;filter:${tone}">`
        : `<span style="font-size:20px;font-weight:700;line-height:1.3;color:${K.strong};direction:${dir}">${esc(clientName(s.client))}</span>`
      return `<div style="height:${px(96)}px;margin-bottom:${px(24)}px;display:flex;align-items:center;gap:22px">${client}${ev
        ? `<span style="width:1px;height:${px(58)}px;background:${K.line}"></span><img src="${ev}" alt="" style="max-width:${px(190)}px;max-height:${px(84)}px;object-fit:contain;filter:${dark ? white : 'none'}">` : ''}</div>`
    }
    const tagRow = (tags, K) => (tags.length ? `<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:20px">${tags.map(t => `<span style="border:1px solid ${K.pill};border-radius:99px;padding:6px 16px;font-size:17px;color:${K.muted};white-space:nowrap">${esc(t)}</span>`).join('')}</div>` : '')
    const filmLink = (s, K, top = 18) => (s.video ? `<div style="margin-top:${top}px"><a href="${s.video}" style="display:inline-flex;align-items:center;gap:9px;padding:6px 16px;border:1px solid ${K.accent};color:${K.accent};font-size:17px;font-weight:600;text-decoration:none;direction:${dir}"><svg viewBox="0 0 24 24" width="17" height="17" fill="${K.accent}" style="flex:none"><path d="M8 5v14l11-7z"/></svg><span>${EN ? 'Project film' : 'فيديو المشروع'}</span></a></div>` : '')
    const DARK = { strong: '#ffffff', body: 'rgba(255,255,255,.88)', line: 'rgba(255,255,255,.16)', muted: 'rgba(255,255,255,.66)', pill: 'rgba(255,255,255,.28)', accent: '#afda68' }
    const LIGHT = { strong: '#0f1b28', body: 'rgba(15,27,40,.86)', line: 'rgba(15,27,40,.16)', muted: 'rgba(15,27,40,.60)', pill: 'rgba(15,27,40,.24)', accent: '#457a2e' }
    const projectPage = (s, dark) => {
      const pg = (dark ? P(17) : P(16)).cloneNode(true)       // v7's dark page has the photo on the right
      const K = dark ? DARK : LIGHT
      const frame = $(pg, ':scope > div[style*="width:660px;z-index:2"] > div[style*="overflow:hidden"]')
      frame.innerHTML = s.photos.length ? photoFrame(s, dark)
        : `<div style="position:absolute;inset:0;background:${dark ? '#132232' : '#eef1ea'};display:flex;align-items:center;justify-content:center;padding:48px">
        <div style="width:100%;height:100%;border:3px dashed ${K.accent};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;direction:${dir}">
          <span style="font-size:30px;font-weight:700;color:${K.strong}">${EN ? 'Project photo needed here' : 'مطلوب صورة للمشروع هنا'}</span>
          <span style="font-size:20px;color:${K.muted}">${esc(s.title)}</span></div></div>`
      $(pg, ':scope > div[style*="top:60px"][style*="width:540px"]').remove()
      pg.querySelectorAll(':scope > div[style*="linear-gradient(180deg,rgba(15,27,40"]').forEach(d => d.remove())
      const col = $(pg, ':scope > div[style*="top:112px"][style*="width:540px"]')
      keep(col)
      col.setAttribute('style', `position:absolute;top:0;bottom:0;${dark ? 'left' : 'right'}:72px;width:540px;display:flex;flex-direction:column;justify-content:center;direction:${dir};text-align:${start}`)
      const badge = t => `<span style="display:inline-block;padding:1px 10px;background:#afda68;color:#0f1b28;font-size:15px;font-weight:700">★ ${esc(t)}</span>`
      const fill = withText => { col.innerHTML = `<div class="pc">${logoRow(s, dark, K, (s.parts || []).length > 2 ? 0.8 : 1)}
        <div style="font-size:36px;font-weight:700;line-height:1.3;color:${K.strong}">${esc(s.title)}</div>
        ${s.sub ? `<div style="font-size:22px;font-weight:600;color:${K.accent};margin-top:6px">${esc(s.sub)}</div>` : ''}
        ${s.text ? `<div style="font-size:21px;line-height:1.7;color:${K.body};margin-top:18px">${esc(s.text)}</div>` : ''}
        ${(s.parts || []).map((x, i) => `<div style="margin-top:14px;border-top:1px solid ${K.line};padding-top:12px"><div style="display:flex;gap:12px;align-items:baseline;font-size:21px;font-weight:600;color:${K.strong}"><span style="font-size:17px;font-weight:700;color:${K.accent}">${String(i + 1).padStart(2, '0')}</span><span>${esc(x.title)}</span></div>${withText && x.text ? `<div style="font-size:18px;line-height:1.6;color:${K.body};margin-top:4px">${esc(x.text)}</div>` : ''}</div>`).join('')}
        ${s.award ? `<div style="margin-top:16px">${badge(s.award)}</div>` : ''}
        ${tagRow(s.tags, K)}${filmLink(s, K)}</div>` }
      fill(true)
      body.appendChild(pg)
      // a page of several parts keeps their descriptions only while the type stays comfortable
      if (fit(col) < 0.88 && (s.parts || []).some(x => x.text)) { fill(false); fit(col) }
      return pg
    }

    // A second page for a project with more photographs than its frame holds:
    // the photographs alone, across the page, over a navy foot that names it.
    const galleryPage = s => {
      const pg = P(17).cloneNode(true)
      $(pg, ':scope > div[style*="width:660px;z-index:2"]').remove()
      $(pg, ':scope > div[style*="top:60px"][style*="width:540px"]').remove()
      $(pg, ':scope > div[style*="top:112px"][style*="width:540px"]').remove()
      const g = s.gallery, pos = g.pos || []
      const melt = `linear-gradient(180deg,${ramp(548, 100, false)})`
      pg.appendChild(html(`<div style="position:absolute;inset:0;z-index:2">${bake(`<div style="position:absolute;left:0;right:0;top:0;height:648px;-webkit-mask-image:${melt};mask-image:${melt}">${montage(g.layout, 1280, 648, g.photos, { ...g, bake: false })}</div>`)}</div>`))
      pg.appendChild(keep(html(`<div style="position:absolute;left:0;right:0;bottom:0;height:82px;z-index:3">
        <div style="position:absolute;${EN ? 'left' : 'right'}:72px;top:0;bottom:0;display:flex;align-items:center;gap:14px;direction:${dir}">
          <span style="width:46px;height:3px;background:linear-gradient(90deg,#afda68,#457a2e)"></span>
          <span style="font-size:21px;font-weight:700;color:#ffffff">${esc(s.title)}</span>
          <span style="width:1px;height:22px;background:rgba(255,255,255,.22)"></span>
          <span style="font-size:17px;color:#a9c39a">${EN ? 'Project photographs' : 'صور من المشروع'}</span></div></div>`)))
      const foot = $(pg, ':scope > div[style*="bottom:50px"][style*="display:flex"]')
      foot.setAttribute('style', foot.getAttribute('style').replace('left:72px', EN ? 'right:72px' : 'left:72px').replace('bottom:50px', 'bottom:50px;z-index:4'))
      body.appendChild(pg)
      return pg
    }

    // An award-winning project is set apart: gold where the other pages are green,
    // its photographs framed rather than bled, and the trophy beside the citation.
    const GOLD = { hi: '#f0d98a', mid: '#dcb95c', lo: '#b98a2f' }
    const awardPage = s => {
      const pg = P(17).cloneNode(true)
      $(pg, ':scope > div[style*="width:660px;z-index:2"]').remove()
      $(pg, ':scope > div[style*="top:60px"][style*="width:540px"]').remove()
      const K = { ...DARK, accent: GOLD.mid, pill: 'rgba(220,185,92,.45)' }
      const X = 664, W = 560, T = 62, H = 596, hero = 336                 // the framed photographs, on the right
      pg.appendChild(html(`<div style="position:absolute;left:0;right:0;top:0;height:6px;background:linear-gradient(90deg,${GOLD.lo},${GOLD.hi} 50%,${GOLD.lo});z-index:3"></div>`))
      pg.appendChild(html(`<div style="position:absolute;right:-220px;top:-240px;width:900px;height:900px;border-radius:50%;background:radial-gradient(closest-side,rgba(240,217,138,.13),rgba(240,217,138,0));z-index:1"></div>`))
      pg.appendChild(html(`<div style="position:absolute;left:${X}px;top:${T}px;width:${W}px;height:${H}px;z-index:2">
        <div style="position:absolute;inset:-11px;border:1px solid rgba(220,185,92,.55)"></div>
        <div style="position:absolute;inset:0;overflow:hidden;background:${NAVY}">${montage('hero2', W, H, s.photos, { ...(s.opts || {}), hero }, false, s.captions || [], 'right', 12)}</div></div>`))
      const col = $(pg, ':scope > div[style*="top:112px"][style*="width:540px"]')
      keep(col)
      col.setAttribute('style', `position:absolute;top:0;bottom:0;left:72px;width:530px;z-index:2;display:flex;flex-direction:column;justify-content:center;direction:${dir};text-align:${start}`)
      col.innerHTML = `<div class="pc">${logoRow(s, true, K, 0.76)}
        <div style="display:inline-flex;align-items:center;gap:9px;padding:4px 14px;background:linear-gradient(90deg,${GOLD.hi},${GOLD.mid});color:${NAVY};font-size:15px;font-weight:700"><span>★</span><span>${EN ? 'Award-winning project' : 'مشروع حائز على جائزة'}</span></div>
        <div style="font-size:31px;font-weight:700;line-height:1.3;color:#ffffff;margin-top:12px">${esc(s.title)}</div>
        <div style="font-size:19px;line-height:1.65;color:${K.body};margin-top:10px">${esc(s.text)}</div>
        <div style="display:flex;align-items:center;gap:20px;margin-top:16px;padding-top:16px;border-top:1px solid rgba(220,185,92,.40)">
          <div data-trophy="1" style="flex:none;width:132px;height:158px;background:#ffffff;box-shadow:0 0 0 2px ${GOLD.mid};padding:8px;box-sizing:border-box"><img src="${A.photos[s.trophy]}" alt="" style="width:100%;height:100%;object-fit:contain"></div>
          <div style="min-width:0">
            <div style="font-size:15px;font-weight:700;color:${GOLD.mid}">${EN ? 'THE AWARD' : 'الجائزة'}</div>
            <div style="font-size:24px;font-weight:700;line-height:1.35;color:${GOLD.hi};margin-top:4px">${esc(s.award)}</div>
            <div style="font-size:17px;line-height:1.5;color:rgba(255,255,255,.78);margin-top:6px">${esc(s.awardBy)}</div></div></div>
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:14px">${tagRow(s.tags, K).replace('margin-top:20px', 'margin-top:0')}${filmLink(s, K, 0)}</div></div>`
      body.appendChild(pg)
      fit(col, 575)
      return pg
    }

    // Every project in the client's order. Light and navy pages alternate among
    // the ordinary pages; a gallery follows its project, and award pages keep
    // their own ground.
    const projectPages = []
    let turn = 0, half = 1
    for (const s of specs) {
      if (s.slug === 'sab-founding-day') half = projectPages.length        // the pause sits between government and companies
      if (s.trophy) { projectPages.push(awardPage(s)); continue }
      projectPages.push(projectPage(s, turn++ % 2 === 0))
      if (s.gallery) projectPages.push(galleryPage(s))
    }

    /* ── Clients: the approved list ───────────────────────────────────── */
    {
      const cp = P(32)
      setHeader(cp, 'عملاؤنا', 'Our Clients')
      const grid = $(cp, 'div[style*="grid-template-columns:repeat(5,1fr)"]')
      const proto = grid.firstElementChild
      grid.innerHTML = ''
      for (const c of C.clients.filter(logoOf)) {
        const cell = proto.cloneNode(true)
        const lg = logoOf(c)
        cell.style.height = '98px'
        cell.innerHTML = lg
          ? `<div style="width:150px;height:66px;display:flex;align-items:center;justify-content:center"><img src="${lg}" alt="${esc(L(c))}" style="max-width:100%;max-height:100%;object-fit:contain;filter:${c.onDark ? 'brightness(0)' : 'none'}"></div>`
          : `<span style="font-size:16px;font-weight:600;line-height:1.4;color:rgba(15,27,40,.78);direction:${dir};text-align:center">${esc(L(c))}</span>`
        grid.appendChild(cell)
      }
      grid.style.gridTemplateColumns = 'repeat(6,1fr)'
      grid.style.direction = dir
      for (const d of cp.querySelectorAll('div, span')) if (d.textContent.includes('شبكة الشعارات') && !d.querySelector('div, span')) d.remove()
    }

    /* ── Closing: the closing line and the contact details, one page ──── */
    const closing = P(34)
    {
      setHeader(closing, 'التواصل', 'Contact')
      const scrim = document.createElement('div')
      scrim.setAttribute('style', 'position:absolute;inset:0;background:linear-gradient(90deg,rgba(15,27,40,.92) 0%,rgba(15,27,40,.70) 50%,rgba(15,27,40,.10) 100%)')
      $(closing, ':scope > div[style*="position:absolute;inset:0"]').appendChild(scrim)
      const lineBox = $(closing, ':scope > div[style*="top:266px;right:110px"]')
      lineBox.setAttribute('style', `position:absolute;top:210px;right:72px;width:500px;direction:${dir};text-align:${start}`)
      keep(lineBox)
      const inner = lineBox.firstElementChild
      inner.setAttribute('style', '')
      inner.children[1].remove()
      inner.children[0].textContent = L(C.brand.tagline)
      inner.children[0].setAttribute('style', 'font-size:50px;font-weight:700;line-height:1.35;color:#ffffff')
      const block = $(P(35), ':scope > div[style*="top:186px;left:72px;width:600px"]')
      closing.appendChild(block)
      block.style.width = '590px'
      const rows = [...block.querySelectorAll('div[style*="padding:12px 0"]')]
      const labels = EN ? ['Phone & WhatsApp', 'Email', 'Website', 'Address', 'Social'] : ['الهاتف والواتساب', 'البريد', 'الموقع الإلكتروني', 'العنوان', 'حسابات التواصل']
      const link = (href, t) => `<a class="lt" href="${href}" style="color:inherit;text-decoration:none">${t}</a>`
      const values = [
        link(C.contactLinks.whatsapp, C.contact.phone), link('mailto:' + C.contact.email, C.contact.email), link(C.contact.websiteHref, C.contact.website), esc(L(C.contact.address)),
        // one handle on every network: the handle once, then each network's mark, linked
        `<span style="display:inline-flex;align-items:center;gap:16px;direction:ltr;vertical-align:middle"><span class="lt" style="font-size:19px;font-weight:600">${esc(C.contact.socialHandle)}</span><span style="width:1px;height:24px;background:rgba(255,255,255,.24)"></span>${C.contact.social.map(x => `<a href="${x.href}" title="${x.label}" style="display:inline-flex"><svg viewBox="0 0 24 24" width="28" height="28" fill="#afda68" style="flex:none"><path d="${ICONS[x.id]}"/></svg></a>`).join('')}</span>`,
      ]
      rows.slice(0, 5).forEach((r, i) => {
        r.children[0].textContent = labels[i]; r.children[0].style.width = '175px'
        r.children[1].innerHTML = values[i]
        if (EN) { r.style.direction = 'ltr'; r.children[0].style.textAlign = 'left'; r.children[1].style.textAlign = 'left' }
      })
      if (rows[5]) rows[5].remove()                       // no QR code has been supplied
      if (EN) {                                           // the title is on the left, so the lockup moves to the right
        const lg = $(closing, ':scope > div[style*="top:54px"][style*="z-index:9"]')
        lg.style.left = 'auto'; lg.style.right = '64px'; lg.style.display = 'flex'; lg.style.justifyContent = 'flex-end'
      }
      // v7 closed the page on the company's registered name and commercial
      // registration number, in both languages. Neither edition carries that line.
      const [legalAr, legalEn] = block.querySelectorAll('div[style*="margin-top"]:not([style*="padding"])')
      legalAr.remove(); legalEn.remove()
    }

    /* ── Chapter dividers, cloned from v7's PAUSE page on navy ────────── */
    const pause = P(22)
    // `art` is either a photograph for v7's star window or a panel of our own,
    // set against the page's right edge and cut with the chevron.
    const cutPanel = (width, inner) => `<div style="position:absolute;right:0;top:0;bottom:0;width:${width}px;z-index:2">
      <div style="position:absolute;inset:0;overflow:hidden;background:${NAVY}">${inner}</div>
      <div style="position:absolute;left:-1px;top:0;bottom:0;width:120px;z-index:3"><svg width="120" height="720" viewBox="0 0 120 720" preserveAspectRatio="none"><polygon points="0,0 0,720 120,720 36,432 86,288 0,0" fill="${NAVY}"></polygon></svg></div></div>`
    const makeDivider = (ar, en, ar2, en2, art, links) => {
      const d = pause.cloneNode(true)
      d.classList.remove('light'); d.setAttribute('style', 'background:#0f1b28')
      const wm = $(d, ':scope > div[style*="top:-170px;right:-240px"]')
      wm.setAttribute('style', wm.getAttribute('style').replace(/color:#[0-9a-f]+/, 'color:#ffffff').replace(/opacity:0\.0\d+/, 'opacity:0.035'))
      const win = $(d, ':scope > div[style*="right:-400px"]')
      if (art.panel) win.replaceWith(html(art.panel))
      else {
        const svgImg = $(d, 'svg image'), clip = $(d, 'clipPath'), id = 'dv' + Math.random().toString(36).slice(2, 8)
        svgImg.setAttribute('href', art.photo); clip.id = id; svgImg.setAttribute('clip-path', `url(#${id})`)
      }
      setHeader(d, ar, en)
      headOf(d).style.color = '#ffffff'
      const big = bigOf(d)
      big.textContent = EN ? en2 : ar2; big.style.color = '#ffffff'
      big.nextElementSibling.remove()
      if (EN) { big.style.direction = 'ltr'; big.style.textAlign = 'left' }
      const list = document.createElement('div')
      list.setAttribute('data-keep-fs', '1')
      list.setAttribute('style', 'margin-top:34px;border-top:1px solid rgba(255,255,255,.14)')
      big.parentElement.appendChild(list)
      for (const f of d.querySelectorAll(':scope > div[style*="bottom:50px"] span')) f.style.color = 'rgba(255,255,255,.55)'
      d._links = links; d._list = list
      return d
    }
    // Services open on one stand followed from drawing to trophy: the client's six
    // frames, stacked in order as in the client's own example.
    const SEQ_POS = ['50% 42%', '50% 50%', '50% 40%', '50% 38%', '50% 26%', '50% 46%']
    const SEQ = [1, 2, 3, 4, 5, 6].map(i => 'seq-' + i), SEQ_F = 46, SEQ_TILT = -3, seqK = reach(560, SEQ_TILT, SEQ_F)
    const sequence = cutPanel(560, bake(SEQ.map((nm, i) => layer({ photo: i, box: [0, i ? i * 120 - seqK : 0, 560, 120 + (i ? seqK : 0) + (i < 5 ? seqK : 0)],
      fade: i ? [['top', SEQ_TILT, SEQ_F]] : [] }, 560, false, SEQ, SEQ_POS)).join('')))
    // Our work opens on the stands themselves: the client's collage of their models.
    const collage = cutPanel(640, `<img src="${A.photos['work-collage']}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">`)
    const D = {
      about: makeDivider('من نحن', 'Who We Are', 'فريق واحد، وقصة تُروى.', 'One team, and a story to tell.', { photo: A.photos['mood-riyadh'] },
        [['من نحن', 'Who We Are', P(5)], ['الرؤية والرسالة والقيم', 'Vision, Mission & Values', P(7)]]),
      services: makeDivider('خدماتنا وحلولنا', 'Services & Solutions', 'من الفكرة الأولى إلى لحظة التسليم.', 'From the first idea to the final handover.', { panel: sequence },
        [['خدماتنا', 'Our Services', partOne], ['حلولنا', 'Our Solutions', overview], ['خدمات أصحاب المعارض', 'For Exhibition Owners', ownerPages[0]], ['منهجية عملنا', 'How We Work', P(11)]]),
      work: makeDivider('أعمالنا', 'Featured Work', 'مشاريع تتحدّث عن نفسها.', 'Work that speaks for itself.', { panel: collage },
        [['أعمالنا', 'Featured Work', P(14)]]),
      clients: makeDivider('عملاؤنا', 'Our Clients', 'ثقةٌ نعتزّ بها، مشروعًا بعد مشروع.', 'Trust we are proud of, one project at a time.', { photo: A.photos['mood-city'] },
        [['عملاؤنا', 'Our Clients', P(32)], ['لماذا فاريوس', 'Why VARIOUS', P(33)]]),
    }
    // The clients statement sits on the divider itself rather than on a page of its own.
    D.clients._list.before(html(`<div data-keep-fs="1" style="margin-top:${EN ? 12 : 18}px;font-size:${EN ? 18.5 : 22}px;line-height:${EN ? 1.5 : 1.6};color:rgba(255,255,255,.86);direction:${dir};text-align:${start}">${esc(L(C.clientsLead))}</div>`))
    if (EN) D.clients._list.style.marginTop = '22px'

    /* ── v7 pages kept from the previous round, each in one language ──── */
    const oneLang = (pg, ar, en) => {
      setHeader(pg, ar, en)
      for (const tw of [...pg.querySelectorAll('.lt')]) {
        if (!/[A-Za-z]/.test(tw.textContent) || tw.closest('div[style*="bottom:50px"]') || tw.parentElement.closest('.lt')) continue
        if (EN) {
          let src = tw.previousElementSibling
          while (src && !/[\u0600-\u06FF]/.test(src.textContent)) src = src.previousElementSibling
          if (src) { src.innerHTML = tw.innerHTML; src.style.direction = 'ltr'; if (!src.closest('span[style*="border-radius:99px"]')) src.style.textAlign = 'left' }
        }
        tw.remove()
      }
    }
    $(P(14), ':scope > div[style*="top:500px;right:72px;width:760px"]')?.remove()
    oneLang(P(14), 'أعمالنا', 'Featured Work')
    {
      let lead = $(P(14), ':scope > div[style*="top:170px;right:72px"]')
      while (lead.firstElementChild) lead = lead.firstElementChild
      lead.textContent = L(C.workLead)
      keep(lead); lead.style.fontSize = (EN ? 33 : 37) + 'px'; lead.style.lineHeight = '1.6'
      lead.parentElement.style.maxWidth = '760px'
      if (EN) { lead.style.direction = 'ltr'; lead.style.textAlign = 'left' }
    }
    oneLang(P(22), 'وقفة', 'Pause')

    /* ── Assemble ──────────────────────────────────────────────────────── */
    const order = [P(1), P(2),
      D.about, P(5), P(7), P(8), P(9),
      D.services, partOne, overview, ...solutionPages, ...ownerPages, P(11),
      D.work, P(14), ...projectPages.slice(0, half), P(22), ...projectPages.slice(half),
      D.clients, P(32), P(33),
      closing]
    body.replaceChildren(...order)
    const total = order.length
    const pageNo = el => String(order.indexOf(el) + 1).padStart(2, '0')
    order.forEach((p, i) => { p.id = 'p' + String(i + 1).padStart(2, '0') })

    // The lockup stays on the cover and the closing page only.
    for (const p of order) if (p !== order[0] && p !== closing) dropLogo(p)

    // Footers: page number, linked back to the contents; v7's internal caption goes.
    for (const p of order) {
      const foot = $(p, ':scope > div[style*="bottom:50px"][style*="display:flex"]'); if (!foot) continue
      foot.style.pointerEvents = 'auto'
      const num = [...foot.children].find(s => s.classList.contains('lt'))
      for (const s of [...foot.children]) if (s !== num) s.remove()
      num.innerHTML = `<a href="#p02" style="color:inherit;text-decoration:none">${pageNo(p)}<span style="opacity:.5"> / ${total}</span></a>`
    }

    // The page rail, rebuilt for the new page count: a dot for every page, the mark
    // on this one. v7 drew its 35 pages as 6px dots 8px apart, 493px in all. With
    // more pages the dots and gaps tighten, so the rail ends above the page's foot
    // and the mark is on the page for the last page as for the first.
    const RAIL = (() => {
      const room = 548 - 17                                  // the rail's longest run, less the mark and its margins
      const pitch = Math.max(5, Math.min(14, Math.floor(room / (total - 1))))
      const dot = pitch >= 12 ? 6 : pitch >= 9 ? 5 : pitch >= 7 ? 4 : 3
      return { dot, gap: pitch - dot }
    })()
    const sized = css => css.replace('width:6px;height:6px', `width:${RAIL.dot}px;height:${RAIL.dot}px`)
    for (const p of order) {
      const rail = railOf(p); if (!rail) continue
      const s = dotStyles[p.classList.contains('light') ? 'light' : 'dark'], i = order.indexOf(p)
      rail.setAttribute('style', rail.getAttribute('style').replace('gap:8px', `gap:${RAIL.gap}px`))
      rail.innerHTML = ''
      for (let k = 0; k < total; k++) {
        if (k === i) { rail.appendChild(markSpan.cloneNode(true)); continue }
        const dot = document.createElement('span'); dot.setAttribute('style', sized(k < i ? s.done : s.todo)); rail.appendChild(dot)
      }
    }

    // Contents.
    {
      const grid = $(P(2), 'div[style*="grid-template-columns:repeat(4,1fr)"]')
      const cellStyle = grid.firstElementChild.getAttribute('style')
      const entries = [
        ['من نحن', 'Who We Are', P(5)], ['الرؤية والرسالة والقيم', 'Vision, Mission & Values', P(7)],
        ['خدماتنا وحلولنا', 'Services & Solutions', partOne], ['منهجية عملنا', 'How We Work', P(11)],
        ['أعمالنا', 'Featured Work', P(14)], ['عملاؤنا', 'Our Clients', P(32)],
        ['لماذا فاريوس', 'Why VARIOUS', P(33)], ['التواصل', 'Contact', closing],
      ]
      setHeader(P(2), 'المحتويات', 'Index')
      grid.style.direction = dir
      grid.style.gridTemplateRows = 'repeat(2,1fr)'          // eight entries: two rows of four
      grid.innerHTML = entries.map(([ar, en, t], i) => `<a href="#${t.id}" style="${cellStyle};color:inherit;text-decoration:none;direction:${dir};text-align:${start}">
        <div style="font-size:30px;font-weight:700;color:#afda68">${String(i + 1).padStart(2, '0')}</div>
        <div style="margin-top:auto"><div style="font-size:19.5px;font-weight:600;line-height:1.4;color:#ffffff">${esc(EN ? en : ar)}</div></div>
        <div style="font-size:12px;color:#a9c39a;margin-top:10px">${EN ? 'p. ' : 'صـ '}${pageNo(t)}</div></a>`).join('')
    }

    // The map of solutions: v7's contents cell, with the group's pictogram where the number was.
    {
      const grid = $(overview, 'div[style*="grid-template-columns:repeat(4,1fr)"]')
      const cellStyle = grid.firstElementChild.getAttribute('style').replace(/padding:[^;]+/, 'padding:18px 20px')
      keep(grid)
      grid.style.gridTemplateColumns = 'repeat(5,1fr)'; grid.style.direction = dir
      grid.innerHTML = C.solutions.map(g => `<a href="#${spreadOf[g.id].id}" style="${cellStyle};color:inherit;text-decoration:none;direction:${dir};text-align:${start}">
        ${glyph(g.id, '#afda68', 40)}
        <div style="margin-top:auto;font-size:19.5px;font-weight:600;line-height:1.4;color:#ffffff">${esc(L(g.title))}</div>
        <div style="font-size:15px;color:#a9c39a;margin-top:8px">${EN ? 'p. ' : 'صـ '}${pageNo(spreadOf[g.id])}</div></a>`).join('') +
        `<div style="${cellStyle}"></div>`
    }

    // Divider contents.
    for (const d of Object.values(D)) {
      d._list.innerHTML = d._links.map(([ar, en, t]) => `<a href="#${t.id}" style="display:flex;direction:${dir};justify-content:space-between;gap:20px;padding:11px 0;border-bottom:1px solid rgba(255,255,255,.08);color:#ffffff;text-decoration:none">
        <span style="font-size:20px;font-weight:600;text-align:${start}">${esc(EN ? en : ar)}</span>
        <span style="font-size:17px;color:#a9c39a">${EN ? 'p. ' : 'صـ '}${pageNo(t)}</span></a>`).join('')
    }

    /* ── Larger type. v7 set body copy at 12–17px on a 1280px page; it
       grows by size band, and boxes sized for the old type grow with it.
       Pages built above carry data-keep-fs and set their own sizes. ───── */
    const grow = z => z <= 12 ? 17 : z <= 15 ? z * 1.36 : z <= 18 ? z * 1.28 : z <= 24 ? z * 1.17 : z <= 40 ? z * 1.06 : z
    for (const el of document.querySelectorAll('.page [style*="font-size"]')) {
      if (el.closest('[data-keep-fs]')) continue
      const m = /font-size:\s*([\d.]+)px/.exec(el.getAttribute('style')); if (!m) continue
      el.style.fontSize = (el.closest('div[style*="bottom:50px"]') ? 15 : Math.round(grow(+m[1]) * 10) / 10) + 'px'
    }
    for (const el of document.querySelectorAll('.page [style*="height:"]')) {
      if (!el.textContent.trim() || el.querySelector('img, svg') || el.closest('[data-keep-fs]')) continue
      const sty = el.getAttribute('style')
      if (/(^|;)\s*height:\s*[\d.]+px/.test(sty)) el.setAttribute('style', sty.replace(/(^|;)(\s*)height:/, '$1$2min-height:'))
    }

    // English edition: a title sits on the left edge of its page's content, so
    // it never lands on the decorative mark when the content is in the right half.
    if (EN) {
      for (const pg of body.querySelectorAll('.page')) {
        const pos = pg.querySelector('[data-hdr]'); if (!pos) continue
        const x0 = pg.getBoundingClientRect().left, y0 = pg.getBoundingClientRect().top
        let min = Infinity
        const w = document.createTreeWalker(pg, NodeFilter.SHOW_TEXT)
        for (let n; (n = w.nextNode());) {
          if (!n.textContent.trim() || pos.contains(n) || n.parentElement.closest('div[style*="bottom:50px"]')) continue
          const rg = document.createRange(); rg.selectNodeContents(n)
          const r = rg.getBoundingClientRect()
          if (!r.width || r.top - y0 < 130 || r.bottom - y0 > 650) continue
          min = Math.min(min, r.left - x0)
        }
        for (const im of pg.querySelectorAll('img[alt]')) {         // client logos count as content; decorative art does not
          const r = im.parentElement.getBoundingClientRect()          // the logo's box: the image itself may not have decoded yet
          if (r.width && r.width < 600 && r.height < 400 && r.top - y0 > 130 && r.bottom - y0 < 650) min = Math.min(min, r.left - x0)
        }
        if (min !== Infinity && min > 200) { pos.style.left = Math.round(min) + 'px'; pos.style.right = 'auto' }
      }
    }

    // Western digits throughout.
    const walker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT)
    for (let n; (n = walker.nextNode());) if (INDIC.test(n.nodeValue)) n.nodeValue = western(n.nodeValue)

    return { pages: total, leftovers: [] }
  }
})()
