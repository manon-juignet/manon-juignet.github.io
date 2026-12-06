<script setup>
// Pistes claires en fond de page (toutes les pages sauf l'accueil, qui a
// son propre circuit). Décoratif : aria-hidden, sans clic, sous le contenu.
// - en-tête (420 px de haut) : jusqu'à 10 pistes (4 sur téléphone) qui
//   partent des bords et s'arrêtent loin du texte ;
// - marges latérales (ordinateur) : une piste en créneau tous les 500 à
//   700 px, jusqu'à 120 px environ au-dessus du pied de page.
// Règles du dessin :
// - jamais à moins de 40 px d'une ligne de texte, ni de 16 px d'une carte
//   ou d'une image ;
// - aucune piste ne touche ni ne croise une autre (18 px au moins), les
//   fins de pistes ne s'alignent pas, et une piste coupée par un obstacle
//   recule d'une longueur aléatoire puis finit par un coude à 45° ;
// - chaque via est posé sur un point réel de sa piste.
// Le dessin vient d'un générateur pseudo-aléatoire initialisé avec le nom
// de la route : même page et même largeur, même dessin.
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const host = ref(null)
const size = ref({ w: 0, h: 0 })
const paths = ref([]) // { d, flow: { d, delay } | null }
const vias = ref([]) // [x, y]

const HEADER_H = 420
const TEXT_MARGIN = 40 // distance minimale au texte
const BOX_MARGIN = 16 // distance minimale aux cartes et images
const CIRCUIT_MARGIN = 24 // distance minimale aux pistes bordeaux du contenu
const TRACK_GAP = 18 // distance minimale entre deux pistes ou via
const CORNER = 36 // coin coupé à 45°
const FOOTER_GAP = 64 // marge au-dessus du pied de page (mt-16)
const FOOTER_CLEAR = 120 // les pistes s'arrêtent 120 px au-dessus du pied de page
const STEP = 4 // pas d'échantillonnage le long d'une piste

// Générateur pseudo-aléatoire reproductible (mulberry32)
function rng(seedText) {
  let h = 1779033703
  for (const c of String(seedText)) (h = Math.imul(h ^ c.charCodeAt(0), 3432918353)), (h = (h << 13) | (h >>> 19))
  let a = h >>> 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Rectangles à éviter : lignes de texte réelles et blocs visuels
// (les repères aria-hidden comme X1 sont couverts par .chip)
function obstacles(base) {
  const out = []
  // texte : les lignes réelles de chaque nœud de texte visible
  const walker = document.createTreeWalker(base, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) =>
      n.textContent.trim() && !n.parentElement.closest('[data-backdrop],[aria-hidden="true"],.sr-only')
        ? NodeFilter.FILTER_ACCEPT
        : NodeFilter.FILTER_REJECT,
  })
  const range = document.createRange()
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    range.selectNodeContents(n)
    for (const r of range.getClientRects()) if (r.width > 0 && r.height > 0) out.push({ r, m: TEXT_MARGIN })
  }
  for (const el of base.querySelectorAll('figure,img,video,svg,.card,.frame,.btn')) {
    if (el.closest('[data-backdrop]')) continue
    const r = el.getBoundingClientRect()
    if (r.width > 0 && r.height > 0) out.push({ r, m: BOX_MARGIN })
  }
  // pistes bordeaux du contenu (rails de cartes, rails des niveaux, frise) :
  // une piste de fond ne s'en approche pas
  for (const el of base.querySelectorAll('[data-circuit], [data-circuit] *')) {
    const r = el.getBoundingClientRect()
    if (r.width > 0 && r.height > 0) out.push({ r, m: CIRCUIT_MARGIN })
  }
  // étiquettes et rangées de titre (piste, via, repère, titre) : une piste
  // de fond ne doit ni les toucher ni s'arrêter contre elles
  for (const el of base.querySelectorAll('.chip,[data-title-row]')) {
    if (el.closest('[data-backdrop]')) continue
    const r = el.getBoundingClientRect()
    if (r.width > 0 && r.height > 0) out.push({ r, m: TEXT_MARGIN })
  }
  return out
}

function distToSeg(px, py, [x0, y0, x1, y1]) {
  const dx = x1 - x0
  const dy = y1 - y0
  const l2 = dx * dx + dy * dy
  const t = l2 ? Math.max(0, Math.min(1, ((px - x0) * dx + (py - y0) * dy) / l2)) : 0
  return Math.hypot(px - (x0 + t * dx), py - (y0 + t * dy))
}

const toD = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ')
const polyLen = (pts) => pts.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0)
const segsOf = (pts) => pts.slice(1).map((p, i) => [pts[i][0], pts[i][1], p[0], p[1]])

let last = { w: 0, h: 0, seed: '' }

function build(force = false) {
  const main = host.value?.parentElement
  const content = main?.querySelector('[data-page-content]')
  if (!main || !content) return
  const W = main.clientWidth
  const H = content.offsetHeight
  const seed = route.name ?? 'page'
  if (!force && seed === last.seed && Math.abs(W - last.w) <= 2 && Math.abs(H - last.h) <= 2) return
  last = { w: W, h: H, seed }

  const b = main.getBoundingClientRect()
  const rects = obstacles(main).map(({ r, m }) => ({
    l: r.left - b.left - m,
    r: r.right - b.left + m,
    t: r.top - b.top - m,
    b: r.bottom - b.top + m,
    cx: (r.left + r.right) / 2 - b.left,
    cy: (r.top + r.bottom) / 2 - b.top,
  }))
  const hitRect = (x, y) => rects.find((r) => x > r.l && x < r.r && y > r.t && y < r.b)
  const rand = rng(seed)
  const R = (a, z) => a + rand() * (z - a)
  const mobile = W < 768
  const limitY = H + FOOTER_GAP - FOOTER_CLEAR

  const segs = [] // segments déjà tracés
  const viaPts = [] // via déjà posés
  const ends = [] // fins de pistes (en-tête)
  const out = []
  const outVias = []

  // Un point est-il libre ? (zone, obstacles, autres pistes et via)
  function free(x, y, zone) {
    if (x < -1 || x > W + 1 || y < zone.top - 1 || y > zone.bottom + 1) return { ok: false }
    const r = hitRect(x, y)
    if (r) return { ok: false, rect: r }
    if (segs.some((s) => distToSeg(x, y, s) < TRACK_GAP)) return { ok: false }
    if (viaPts.some(([vx, vy]) => Math.hypot(x - vx, y - vy) < TRACK_GAP)) return { ok: false }
    return { ok: true }
  }

  // Suit la polyligne et la coupe avant le premier point bloqué, avec un
  // recul aléatoire, puis tente un dernier coude à 45° qui s'éloigne.
  function trim(pts, zone, minLen) {
    if (!free(pts[0][0], pts[0][1], zone).ok) return null
    const res = [pts[0]]
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = res[res.length - 1]
      const [x1, y1] = pts[i]
      const seg = Math.hypot(x1 - x0, y1 - y0)
      let stop = null
      // échantillons tous les STEP px, point d'arrivée (coude) compris
      for (let s = Math.min(STEP, seg); ; s = Math.min(s + STEP, seg)) {
        const f = free(x0 + ((x1 - x0) * s) / seg, y0 + ((y1 - y0) * s) / seg, zone)
        if (!f.ok) {
          stop = { s, rect: f.rect }
          break
        }
        if (s >= seg) break
      }
      if (!stop) {
        res.push(pts[i])
        continue
      }
      // recul aléatoire avant l'obstacle
      const back = Math.max(0, stop.s - R(14, 60))
      if (back < 8) {
        // trop près du coude : on recule sur le segment précédent
        if (res.length >= 2) {
          const end = res.pop()
          const prev = res[res.length - 1]
          const L = Math.hypot(end[0] - prev[0], end[1] - prev[1])
          const cut = L - R(14, 60)
          if (cut > 8) res.push([prev[0] + ((end[0] - prev[0]) * cut) / L, prev[1] + ((end[1] - prev[1]) * cut) / L])
        }
        return finish(res, minLen)
      }
      const ux = (x1 - x0) / seg
      const uy = (y1 - y0) / seg
      const p = [x0 + ux * back, y0 + uy * back]
      res.push(p)
      // coude à 45° qui s'éloigne de l'obstacle
      if (stop.rect && Math.abs(ux) + Math.abs(uy) > 0) {
        const sides = Math.abs(uy) < 0.01 ? [[ux, 1], [ux, -1]] : Math.abs(ux) < 0.01 ? [[1, uy], [-1, uy]] : []
        const away = sides.sort(
          (A, B) =>
            Math.hypot(p[0] + A[0] * 20 - stop.rect.cx, p[1] + A[1] * 20 - stop.rect.cy) <
            Math.hypot(p[0] + B[0] * 20 - stop.rect.cx, p[1] + B[1] * 20 - stop.rect.cy)
              ? 1
              : -1,
        )
        const L = R(16, 32)
        for (const [ex, ey] of away) {
          const n = Math.hypot(ex, ey)
          const e = [p[0] + (ex / n) * L, p[1] + (ey / n) * L]
          let ok = true
          for (let s = STEP; s <= L; s += STEP) {
            if (!free(p[0] + (ex / n) * s, p[1] + (ey / n) * s, zone).ok) {
              ok = false
              break
            }
          }
          if (ok) {
            res.push(e)
            break
          }
        }
      }
      return finish(res, minLen)
    }
    return finish(res, minLen)
  }
  const finish = (res, minLen) => (res.length > 1 && polyLen(res) >= minLen ? res : null)

  // Fins de pistes : pas d'alignement ni de fins trop proches
  function endOk([x, y]) {
    return ends.every(
      ([ex, ey]) =>
        Math.hypot(x - ex, y - ey) >= 40 &&
        !(Math.abs(y - ey) <= 12 && Math.abs(x - ex) < 300) &&
        !(Math.abs(x - ex) <= 12 && Math.abs(y - ey) < 200),
    )
  }

  function commit(pts, via, isEnd) {
    const flow = out.length % 3 === 1 ? { d: R(1.1, 2.2).toFixed(2), delay: (-R(0, 2)).toFixed(2) } : null
    out.push({ d: toD(pts), flow })
    segs.push(...segsOf(pts))
    if (isEnd) ends.push(pts[pts.length - 1])
    // un via n'est dessiné que s'il est sur sa piste (moins de 1 px)
    if (via && segsOf(pts).some((s) => distToSeg(via[0], via[1], s) < 1)) {
      outVias.push(via)
      viaPts.push(via)
    }
  }

  // 1. En-tête : pistes depuis les bords gauche, droit et haut
  const headerZone = { top: 0, bottom: Math.min(HEADER_H, H) }
  const target = mobile ? 4 : 10
  let count = 0
  for (let tries = 0; tries < 160 && count < target; tries++) {
    const kind = rand()
    const dir = rand() < 0.5 ? -1 : 1
    const zb = headerZone.bottom
    let pts
    if (kind < 0.4) {
      const y = R(24, zb - 24)
      const x1 = W - R(40, mobile ? 90 : 260)
      const y2 = Math.min(zb - 12, Math.max(12, y + dir * CORNER))
      pts = [[W, y], [x1, y], [x1 - Math.abs(y2 - y), y2], [x1 - Math.abs(y2 - y) - R(40, 220), y2]]
    } else if (kind < 0.7) {
      const y = R(24, zb - 24)
      const x1 = R(40, 220)
      const y2 = Math.min(zb - 12, Math.max(12, y + dir * CORNER))
      pts = [[0, y], [x1, y], [x1 + Math.abs(y2 - y), y2], [x1 + Math.abs(y2 - y) + R(40, 200), y2]]
    } else {
      const x = R(W * 0.5, W - 30)
      const y1 = R(20, 90)
      const side = rand() < 0.6 ? -1 : 1
      pts = [[x, 0], [x, y1], [x + side * CORNER, y1 + CORNER], [x + side * (CORNER + R(50, 200)), y1 + CORNER]]
    }
    const t = trim(pts, headerZone, 70)
    if (!t) continue
    const end = t[t.length - 1]
    if (!endOk(end)) continue
    commit(t, end, true)
    count++
  }

  // 2. Marges latérales (ordinateur) : créneaux jusqu'à 120 px au-dessus du pied de page
  if (!mobile) {
    const box = main.querySelector('.container-site')
    if (box) {
      const cr = box.getBoundingClientRect()
      const cs = getComputedStyle(box)
      const left = cr.left - b.left + parseFloat(cs.paddingLeft)
      const right = cr.right - b.left - parseFloat(cs.paddingRight)
      const sideZone = { top: HEADER_H, bottom: limitY }
      const room = (w) => w - BOX_MARGIN - CORNER - 6
      let y = HEADER_H + R(60, 180)
      let side = rand() < 0.5 ? 'l' : 'r'
      while (y < limitY - 2 * CORNER - 80) {
        let len = R(120, 260)
        if (y + 2 * CORNER + len > limitY) len = limitY - y - 2 * CORNER
        // dernier créneau : il descend jusqu'à la limite basse
        const next = y + R(500, 700)
        if (next >= limitY - 2 * CORNER - 80) len = Math.max(len, limitY - y - 2 * CORNER)
        const isLast = next >= limitY - 2 * CORNER - 80
        // le dernier créneau est tenté des deux côtés s'il le faut
        const order = isLast ? [side, side === 'l' ? 'r' : 'l'] : [side]
        for (const sd of order) {
          const w = sd === 'l' ? left : W - right
          if (room(w) <= 18) continue
          const a = R(16, Math.max(18, room(w)))
          const X = sd === 'l' ? (v) => v : (v) => W - v
          const pts = [
            [X(0), y],
            [X(a), y],
            [X(a + CORNER), y + CORNER],
            [X(a + CORNER), y + CORNER + len],
            [X(a), y + 2 * CORNER + len],
            [X(0), y + 2 * CORNER + len],
          ]
          const t = trim(pts, sideZone, 120)
          if (!t) continue
          // via : sur un coude réel de la piste raccourcie, sinon au milieu
          // de son plus long segment
          const inner = t.slice(1, -1)
          let via = inner.length ? inner[Math.floor(inner.length / 2)] : null
          if (!via) {
            const sg = segsOf(t).sort((A, B) => Math.hypot(B[2] - B[0], B[3] - B[1]) - Math.hypot(A[2] - A[0], A[3] - A[1]))[0]
            if (Math.hypot(sg[2] - sg[0], sg[3] - sg[1]) >= 40) via = [(sg[0] + sg[2]) / 2, (sg[1] + sg[3]) / 2]
          }
          commit(t, via, false)
          // un créneau coupé avant la limite basse ne compte pas comme le dernier
          if (!isLast || Math.max(...t.map((q) => q[1])) >= limitY - 1) break
        }
        side = side === 'l' ? 'r' : 'l'
        y = next
      }
    }
  }
  size.value = { w: W, h: H }
  paths.value = out
  vias.value = outVias
}

let ro = null
let timer = null
let forceNext = false
const schedule = (delay = 120, force = false) => {
  forceNext = forceNext || force
  clearTimeout(timer)
  timer = setTimeout(() => {
    const f = forceNext
    forceNext = false
    build(f)
  }, delay)
}
// Dessin final, une fois la mise en page stabilisée (polices, page chargée
// à la demande, fondu) : un minuteur à part, qu'aucun autre recalcul
// n'annule
let settleTimer = null
const settle = () => {
  clearTimeout(settleTimer)
  settleTimer = setTimeout(() => build(true), 1000)
}
const onImageLoad = (e) => {
  if (e.target?.tagName === 'IMG') schedule(150, true)
}

onMounted(() => {
  const main = host.value.parentElement
  const content = main.querySelector('[data-page-content]')
  schedule(450, true)
  settle()
  // les polices changent la largeur des titres sans changer la hauteur :
  // on redessine une fois qu'elles sont chargées
  document.fonts?.ready.then(() => schedule(60, true))
  ro = new ResizeObserver(() => schedule())
  ro.observe(content)
  main.addEventListener('load', onImageLoad, true)
  window.addEventListener('resize', schedule)
})
onBeforeUnmount(() => {
  ro?.disconnect()
  clearTimeout(timer)
  clearTimeout(settleTimer)
  host.value?.parentElement?.removeEventListener('load', onImageLoad, true)
  window.removeEventListener('resize', schedule)
})
// Changement de page : l'ancien dessin reste affiché jusqu'au nouveau
watch(
  () => route.fullPath,
  () => {
    schedule(450, true)
    settle()
  },
)
</script>

<template>
  <div ref="host" data-backdrop aria-hidden="true" class="pointer-events-none absolute inset-0 z-0 overflow-hidden">
    <svg v-if="size.w" :width="size.w" :height="size.h" :viewBox="`0 0 ${size.w} ${size.h}`" class="block">
      <g fill="none" class="stroke-trace" stroke-width="2.5" stroke-linejoin="round">
        <path v-for="(p, i) in paths" :key="'p' + i" :d="p.d" />
      </g>
      <g fill="none" class="stroke-rose" stroke-width="2.5" stroke-linejoin="round">
        <template v-for="(p, i) in paths" :key="'f' + i">
          <path
            v-if="p.flow"
            class="flow"
            :d="p.d"
            :style="{ animationDuration: `${p.flow.d}s`, animationDelay: `${p.flow.delay}s` }"
          />
        </template>
      </g>
      <g class="fill-page stroke-rose" stroke-width="2.5">
        <circle v-for="([x, y], i) in vias" :key="'v' + i" :cx="x" :cy="y" r="5" />
      </g>
    </svg>
  </div>
</template>
