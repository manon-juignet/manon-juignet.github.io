<script setup>
// Pied de page : piste rouge en créneaux sur toute la largeur, avec 3 via
// fixes aux coudes et 3 points lumineux qui la parcourent de gauche à droite.
// Le chemin est recalculé en pixels à la largeur réelle (pas de SVG étiré),
// pour que les points suivent exactement les montées et les descentes.
import { onMounted, onBeforeUnmount, ref, computed } from 'vue'
import { site } from '../content'
import { useContact } from '../composables/useContact'

const { openContact } = useContact()
const year = new Date().getFullYear()

const PTS = [[0, 20], [340, 20], [360, 6], [700, 6], [720, 20], [1080, 20], [1100, 6], [1440, 6]]
const VIAS = [
  { x: 340, y: 20, filled: true },
  { x: 720, y: 20, filled: false },
  { x: 1100, y: 6, filled: true },
]
// Points mobiles : couleur, durée d'une traversée, départ décalé
const PULSES = [
  { tone: 'cream', dur: 7, delay: 0 },
  { tone: 'rose', dur: 9, delay: -3 },
  { tone: 'cream', dur: 11, delay: -6 },
]

const track = ref(null)
const w = ref(1440)
const measured = ref(false) // points masqués tant que la largeur n'est pas mesurée
const d = computed(() => PTS.map(([x, y], i) => `${i ? 'L' : 'M'}${((x * w.value) / 1440).toFixed(1)} ${y}`).join(' '))
let ro = null
onMounted(() => {
  const measure = () => {
    const nw = Math.max(1, Math.round(track.value.getBoundingClientRect().width))
    if (nw !== w.value) w.value = nw // recalcul seulement si la largeur change
    measured.value = true
  }
  measure()
  ro = new ResizeObserver(measure)
  ro.observe(track.value)
})
onBeforeUnmount(() => ro?.disconnect())
</script>

<template>
  <footer class="on-dark relative mt-16 bg-wine text-on-wine">
    <!-- Piste rouge en créneaux, via fixes et courant -->
    <div ref="track" aria-hidden="true" class="pointer-events-none relative h-[26px] overflow-x-clip">
      <svg class="absolute inset-0 h-full w-full overflow-visible" :viewBox="`0 0 ${w} 26`">
        <path :d="d" fill="none" class="stroke-primary" stroke-width="3" stroke-linejoin="round" />
      </svg>
      <span
        v-for="(p, i) in measured ? PULSES : []"
        :key="'p' + i"
        class="footer-pulse"
        :class="p.tone === 'rose' ? 'pulse-rose' : 'pulse-cream'"
        :style="{ offsetPath: `path('${d}')`, animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s` }"
      ></span>
      <span
        v-for="(v, i) in VIAS"
        :key="'v' + i"
        class="absolute z-[1] h-[13px] w-[13px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[2.5px] border-on-wine"
        :class="v.filled ? 'bg-primary' : 'bg-wine'"
        :style="{ left: `${(v.x * w) / 1440}px`, top: `${v.y}px` }"
      ></span>
    </div>
    <div class="container-site flex flex-col gap-4 pb-8 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
      <p class="font-mono">© {{ year }} {{ site.name }}</p>
      <ul class="flex flex-wrap items-center gap-x-5 gap-y-2">
        <li><RouterLink to="/projets">Projets</RouterLink></li>
        <li><RouterLink to="/competences">Compétences</RouterLink></li>
        <li><RouterLink to="/parcours">Parcours</RouterLink></li>
        <li>
          <button type="button" class="link-like underline underline-offset-[3px] hover:decoration-2" @click="openContact">
            Contact
          </button>
        </li>
      </ul>
    </div>
  </footer>
</template>

<style scoped>
/* Point lumineux qui suit la piste (offset-path en pixels) */
.footer-pulse {
  position: absolute;
  left: 0;
  top: 0;
  width: 8px;
  height: 8px;
  border-radius: 9999px;
  offset-anchor: center;
  offset-rotate: 0deg;
  animation: footer-pulse linear infinite;
}
.pulse-cream {
  background: rgb(var(--c-on-wine));
  filter: drop-shadow(0 0 4px rgb(var(--c-on-wine) / 0.9));
}
.pulse-rose {
  background: rgb(var(--c-rose));
  filter: drop-shadow(0 0 4px rgb(var(--c-rose) / 0.9));
}
@keyframes footer-pulse {
  from {
    offset-distance: 0%;
  }
  to {
    offset-distance: 100%;
  }
}
@media (prefers-reduced-motion: reduce) {
  .footer-pulse {
    display: none;
  }
}
</style>
