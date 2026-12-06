<script setup>
// Pistes claires en fond de page (toutes les pages sauf l'accueil, qui a
// son propre circuit). Décoratif : aria-hidden, sans clic, sous le contenu.
// - en-tête (420 px de haut) : une dizaine de pistes partent des bords de
//   la page et s'arrêtent à 40 px au moins de tout texte ;
// - marges latérales (ordinateur) : une piste en créneau tous les 500 à
//   700 px, qui entre et ressort par le bord de l'écran ;
// - téléphone : en-tête seulement, environ 4 pistes.
// Le dessin est tiré d'un générateur pseudo-aléatoire initialisé avec le nom
// de la route : chaque page a le sien, toujours le même.
import { ref, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const host = ref(null)
const size = ref({ w: 0, h: 0 })
const paths = ref([]) // { d, flow: { d, delay } | null }
const vias = ref([]) // [x, y]

const HEADER_H = 420
const MARGIN = 40 // distance minimale au texte
const BOX_MARGIN = 16 // distance minimale aux cartes et images
const CORNER = 36 // coin coupé à 45°

// Générateur pseudo-aléatoire reproductible (mulberry32)
function rng(seedText) {
  let h = 1779033703
  for (const c of String(seedText)) h = Math.imul(h ^ c.charCodeAt(0), 3432918353), (h = (h << 13) | (h >>> 19))
  let a = h >>> 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Rectangles à éviter : les lignes de texte réelles (pour pouvoir passer à
// côté d'une ligne courte) et les blocs visuels (cartes, images…)
function obstacles(base) {
  const out = []
  const textSel = 'h1,h2,h3,h4,p,li,a,button,figcaption'
  for (const el of base.querySelectorAll(textSel)) {
    const range = document.createRange()
    range.selectNodeContents(el)
    for (const r of range.getClientRects()) if (r.width > 0 && r.height > 0) out.push({ r, m: MARGIN })
  }
  const boxSel = 'figure,img,video,svg:not([aria-hidden] svg),.card,.frame,.chip,[data-title-piste],.btn'
  for (const el of base.querySelectorAll(boxSel)) {
    if (el.closest('[data-backdrop]')) continue
    const r = el.getBoundingClientRect()
    if (r.width > 0 && r.height > 0) out.push({ r, m: BOX_MARGIN })
  }
  return out
}

function build() {
  const main = host.value?.parentElement
  if (!main) return
  const b = main.getBoundingClientRect()
  const W = Math.round(b.width)
  const H = Math.round(main.scrollHeight)
  size.value = { w: W, h: H }
  const rects = obstacles(main).map(({ r, m }) => ({
    l: r.left - b.left - m,
    r: r.right - b.left + m,
    t: r.top - b.top - m,
    b: r.bottom - b.top + m,
  }))
  const blocked = (x, y) => rects.some((r) => x > r.l && x < r.r && y > r.t && y < r.b)
  const rand = rng(route.name ?? 'page')
  const R = (a, z) => a + rand() * (z - a)
  const mobile = W < 768
  const out = []
  const outVias = []

  // Raccourcit une piste au premier obstacle rencontré (polyligne).
  function trim(pts, minLen = 70) {
    if (blocked(pts[0][0], pts[0][1])) return null
    const res = [pts[0]]
    let len = 0
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = res[res.length - 1]
      const [x1, y1] = pts[i]
      const seg = Math.hypot(x1 - x0, y1 - y0)
      let cut = null
      for (let s = 6; s <= seg; s += 6) {
        const x = x0 + ((x1 - x0) * s) / seg
        const y = y0 + ((y1 - y0) * s) / seg
        if (blocked(x, y) || x < -1 || x > W + 1 || y < -1 || y > H + 1) {
          cut = Math.max(0, s - 14)
          break
        }
      }
      if (cut === null) {
        res.push(pts[i])
        len += seg
        continue
      }
      if (cut > 0) {
        res.push([x0 + ((x1 - x0) * cut) / seg, y0 + ((y1 - y0) * cut) / seg])
        len += cut
      }
      break
    }
    return len >= minLen && res.length > 1 ? res : null
  }
  const toD = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ')
  function add(pts, endVia = true) {
    const flow = out.length % 3 === 1 ? { d: R(1.1, 2.2).toFixed(2), delay: (-R(0, 2)).toFixed(2) } : null
    out.push({ d: toD(pts), flow })
    if (endVia) outVias.push(pts[pts.length - 1])
  }

  // 1. En-tête : pistes depuis les bords gauche, droit et haut
  const target = mobile ? 4 : 10
  const zoneH = Math.min(HEADER_H, H)
  for (let tries = 0; tries < 120 && out.length < target; tries++) {
    const kind = rand()
    const dir = rand() < 0.5 ? -1 : 1
    let pts
    if (kind < 0.4) {
      // depuis le bord droit
      const y = R(24, zoneH - 24)
      const x1 = W - R(40, mobile ? 90 : 260)
      const y2 = Math.min(zoneH - 12, Math.max(12, y + dir * CORNER))
      pts = [[W, y], [x1, y], [x1 - Math.abs(y2 - y), y2], [x1 - Math.abs(y2 - y) - R(40, 220), y2]]
    } else if (kind < 0.7) {
      // depuis le bord gauche
      const y = R(24, zoneH - 24)
      const x1 = R(40, 220)
      const y2 = Math.min(zoneH - 12, Math.max(12, y + dir * CORNER))
      pts = [[0, y], [x1, y], [x1 + Math.abs(y2 - y), y2], [x1 + Math.abs(y2 - y) + R(40, 200), y2]]
    } else {
      // depuis le bord haut, dans la moitié droite
      const x = R(W * 0.5, W - 30)
      const y1 = R(20, 90)
      const side = rand() < 0.6 ? -1 : 1
      pts = [[x, 0], [x, y1], [x + side * CORNER, y1 + CORNER], [x + side * (CORNER + R(50, 200)), y1 + CORNER]]
    }
    const t = trim(pts)
    if (t) add(t)
  }

  // 2. Marges latérales (ordinateur) : créneaux qui entrent et ressortent
  if (!mobile) {
    const main0 = main.querySelector('.container-site')
    if (main0) {
      const cr = main0.getBoundingClientRect()
      const cs = getComputedStyle(main0)
      const left = cr.left - b.left + parseFloat(cs.paddingLeft)
      const right = cr.right - b.left - parseFloat(cs.paddingRight)
      const room = (w) => w - BOX_MARGIN
      let y = HEADER_H + R(80, 200)
      let side = rand() < 0.5 ? 'l' : 'r'
      while (y < H - 220) {
        const len = R(120, 260)
        if (side === 'l' && room(left) > 40) {
          const a = R(16, Math.max(18, room(left) - CORNER - 6))
          const pts = [[0, y], [a, y], [a + CORNER, y + CORNER], [a + CORNER, y + CORNER + len], [a, y + 2 * CORNER + len], [0, y + 2 * CORNER + len]]
          const t = trim(pts, 120)
          if (t) add(t, false), outVias.push([a + CORNER, y + CORNER + len / 2])
        } else if (side === 'r' && room(W - right) > 40) {
          const a = W - R(16, Math.max(18, room(W - right) - CORNER - 6))
          const pts = [[W, y], [a, y], [a - CORNER, y + CORNER], [a - CORNER, y + CORNER + len], [a, y + 2 * CORNER + len], [W, y + 2 * CORNER + len]]
          const t = trim(pts, 120)
          if (t) add(t, false), outVias.push([a - CORNER, y + CORNER + len / 2])
        }
        side = side === 'l' ? 'r' : 'l'
        y += R(500, 700)
      }
    }
  }
  paths.value = out
  vias.value = outVias
}

let ro = null
let timer = null
const schedule = (delay = 120) => {
  clearTimeout(timer)
  timer = setTimeout(build, delay)
}
onMounted(() => {
  schedule(350)
  ro = new ResizeObserver(() => schedule())
  ro.observe(host.value.parentElement)
  window.addEventListener('resize', schedule)
})
onBeforeUnmount(() => {
  ro?.disconnect()
  clearTimeout(timer)
  window.removeEventListener('resize', schedule)
})
watch(
  () => route.fullPath,
  async () => {
    paths.value = []
    vias.value = []
    await nextTick()
    schedule(400)
  },
)
</script>

<template>
  <div ref="host" data-backdrop aria-hidden="true" class="pointer-events-none absolute left-0 top-0 z-0">
    <svg
      v-if="size.w"
      :width="size.w"
      :height="size.h"
      :viewBox="`0 0 ${size.w} ${size.h}`"
      class="block"
    >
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
