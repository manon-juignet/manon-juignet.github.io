<script setup>
// Circuit décoratif autour de la photo de l'accueil (540 × 500 unités,
// centre de la photo en 270, 250). Les pistes pâles s'étendent sur tout le
// haut de page ; celles qui partent vers la gauche s'arrêtent sur le fil
// rouge, avec un via rouge à la jonction (jamais de croisement).
// La fin de ces pistes est recalculée à partir de la position réelle du fil.
import { computed, onMounted, onBeforeUnmount, ref } from 'vue'
import { trunk } from '../../composables/useTrunk'

const svg = ref(null)
const endX = ref(-647) // abscisse du fil rouge, en unités du SVG
let ro = null

function update() {
  const el = svg.value
  if (!el) return
  const r = el.getBoundingClientRect()
  const scale = r.width / 540
  endX.value = trunk.on ? (trunk.x - r.left) / scale : -100000
}
onMounted(() => {
  update()
  ro = new ResizeObserver(update)
  ro.observe(document.body)
  window.addEventListener('resize', update)
})
onBeforeUnmount(() => {
  ro?.disconnect()
  window.removeEventListener('resize', update)
})

// Pistes pâles, en listes de points ; animées (flow) ou non
const PALE = [
  { pts: [[120, 250], [-60, 250], [-100, 290], [-2000, 290]], flow: { d: 1.4, delay: 0 } },
  { pts: [[164, 144], [120, 100], [120, 20], [80, -20], [-2000, -20]], flow: { d: 1.4, delay: -0.4 } },
  { pts: [[345, 120], [380, 85], [700, 85]] },
  { pts: [[164, 356], [120, 400], [120, 640]] },
  { pts: [[400, 325], [440, 365], [700, 365]] },
  { pts: [[126, 210], [-20, 210], [-60, 170], [-300, 170], [-340, 130], [-2000, 130]], flow: { d: 2.2, delay: 0 } },
  { pts: [[200, 118], [170, 88], [170, -120]] },
  { pts: [[410, 210], [560, 210], [600, 170], [760, 170]], flow: { d: 1.4, delay: -0.7 } },
  { pts: [[330, 388], [330, 460], [370, 500], [370, 640]], flow: { d: 1.1, delay: 0 } },
  { pts: [[210, 388], [210, 520], [170, 560], [-200, 560], [-240, 600], [-2000, 600]], flow: { d: 1.8, delay: -0.9 } },
  { pts: [[-300, 130], [-300, -120]] },
  { pts: [[-200, 560], [-200, 420], [-240, 380], [-520, 380]] },
]
const PALE_VIAS = [
  [-60, 250], [-20, 210], [-300, 170], [-340, 130], [170, 88], [560, 210], [370, 500], [210, 520],
  [-200, 560], [-240, 380], [120, 100], [80, -20], [380, 85], [120, 400], [440, 365],
]

// Coupe une piste au fil rouge : elle s'arrête à x = endX (jonction)
function clip(pts, e) {
  if (pts[0][0] <= e) return null
  const out = [pts[0]]
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1]
    const [x1, y1] = pts[i]
    if (x1 > e) {
      out.push([x1, y1])
      continue
    }
    const t = (x0 - e) / (x0 - x1)
    out.push([e, y0 + t * (y1 - y0)])
    return { pts: out, junction: out[out.length - 1] }
  }
  return { pts: out, junction: null }
}
const toD = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ')

const pale = computed(() =>
  PALE.map((p) => ({ ...p, c: clip(p.pts, endX.value) })).filter((p) => p.c),
)
const paleVias = computed(() => PALE_VIAS.filter(([x]) => x > endX.value + 8))
const junctions = computed(() => pale.value.map((p) => p.c.junction).filter(Boolean))
</script>

<template>
  <svg ref="svg" viewBox="0 0 540 500" aria-hidden="true" class="hero-circuit absolute inset-0 h-full w-full overflow-visible">
    <g fill="none" class="stroke-trace" stroke-width="2.5" stroke-linejoin="round">
      <path v-for="(p, i) in pale" :key="'p' + i" :d="toD(p.c.pts)" />
    </g>
    <g fill="none" class="stroke-rose" stroke-width="2.5" stroke-linejoin="round">
      <template v-for="(p, i) in pale" :key="'f' + i">
        <path
          v-if="p.flow"
          class="flow"
          :d="toD(p.c.pts)"
          :style="{ animationDuration: `${p.flow.d}s`, animationDelay: `${p.flow.delay}s` }"
        />
      </template>
    </g>
    <g class="fill-page stroke-rose" stroke-width="2.5">
      <circle v-for="([x, y], i) in paleVias" :key="'v' + i" :cx="x" :cy="y" r="5" />
    </g>
    <!-- pistes foncées depuis le bord de la photo -->
    <g fill="none" class="stroke-title" stroke-width="3" stroke-linejoin="round">
      <path d="M270 106 V40 H460" />
      <path d="M396 175 H480 V95" />
      <path d="M411 290 H515" />
      <path d="M270 394 V470 H110" />
      <path d="M129 290 H50 V150" />
      <path d="M153 168 L110 125 H25" />
    </g>
    <g class="flow stroke-primary" fill="none" stroke-width="3" stroke-linejoin="round">
      <path d="M270 106 V40 H460" />
      <path d="M270 394 V470 H110" />
      <path d="M153 168 L110 125 H25" />
    </g>
    <path d="M411 290 H470" fill="none" class="stroke-primary" stroke-width="3" />
    <g class="fill-surface stroke-title" stroke-width="2.5">
      <circle cx="270" cy="40" r="6" /><circle cx="480" cy="175" r="6" /><circle cx="270" cy="470" r="6" />
      <circle cx="50" cy="290" r="6" /><circle cx="110" cy="125" r="6" />
    </g>
    <!-- condensateur en bout de piste -->
    <g transform="translate(470 290)" fill="none" class="stroke-primary" stroke-width="2.5"><path d="M0 -10 V10 M6 -6 V6" /></g>
    <!-- jonctions avec le fil rouge -->
    <g class="fill-primary stroke-title" stroke-width="2.5">
      <circle v-for="([x, y], i) in junctions" :key="'j' + i" :cx="x" :cy="y" r="7" />
    </g>
    <g class="fill-primary stroke-title" stroke-width="2.5">
      <circle cx="460" cy="40" r="7" /><circle cx="480" cy="95" r="7" /><circle cx="110" cy="470" r="7" />
      <circle cx="50" cy="150" r="7" /><circle cx="25" cy="125" r="7" />
    </g>
  </svg>
</template>
