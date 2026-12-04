<script setup>
import { site } from '../content'
import { useContact } from '../composables/useContact'

const { openContact } = useContact()
const year = new Date().getFullYear()
// Via sur la piste en créneaux (en % de la largeur, y en px)
const VIAS = [
  { x: (340 / 1440) * 100, y: 20, filled: true },
  { x: (720 / 1440) * 100, y: 20, filled: false },
  { x: (1100 / 1440) * 100, y: 6, filled: true },
]
</script>

<template>
  <footer class="on-dark relative mt-24 bg-wine text-on-wine">
    <!-- Piste rouge en créneaux ; le fil rouge arrive dessus -->
    <div aria-hidden="true" class="relative h-[26px]">
      <svg class="absolute inset-0 h-full w-full" viewBox="0 0 1440 26" preserveAspectRatio="none">
        <path
          d="M0 20 H340 L360 6 H700 L720 20 H1080 L1100 6 H1440"
          fill="none"
          class="stroke-primary"
          stroke-width="3"
          vector-effect="non-scaling-stroke"
          stroke-linejoin="round"
        />
      </svg>
      <span
        v-for="(v, i) in VIAS"
        :key="i"
        class="absolute h-[13px] w-[13px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[2.5px] border-on-wine"
        :class="v.filled ? 'bg-primary' : 'bg-wine'"
        :style="{ left: `${v.x}%`, top: `${v.y}px` }"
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
