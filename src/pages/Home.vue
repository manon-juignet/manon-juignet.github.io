<script setup>
import { site, featuredProjects } from '../content'
import { asset } from '../utils/typo'
import { useContact } from '../composables/useContact'
import ProjectCard from '../components/ProjectCard.vue'
import MediaFrame from '../components/MediaFrame.vue'
import AppIcon from '../components/AppIcon.vue'
import SectionTitle from '../components/circuit/SectionTitle.vue'
import CircuitBus from '../components/circuit/CircuitBus.vue'
import HeroCircuit from '../components/circuit/HeroCircuit.vue'

const { openContact } = useContact()

// Sinusoïde sous le nom (le via crème glisse dessus)
function sine(x0, w, y0, amp, period, step = 4) {
  let d = `M${x0} ${y0}`
  for (let x = step; x <= w; x += step) d += ` L${x0 + x} ${(y0 - amp * Math.sin((2 * Math.PI * x) / period)).toFixed(1)}`
  return d
}
const SINE_D = sine(25, 370, 15, 10, 92)
const SINE_M = sine(20, 236, 13, 8, 78, 3)

// Petits symboles de schéma des cartes « En bref »
const SYMBOLS = [
  'M0 9 H8 L10 4 L14 14 L18 4 L22 14 L26 4 L30 14 L32 9 H40', // résistance
  'M0 9 H17 M17 2 V16 M23 2 V16 M23 9 H40', // condensateur
  'M0 9 C5 0 10 0 15 9 S25 18 30 9 S35 0 40 9', // onde
  'M23 0 L12 10 H20 L15 18 L28 7 H20 Z', // éclair
]
</script>

<template>
  <div>
    <!-- Haut de page -->
    <section class="relative overflow-hidden border-b-2 border-title bg-page">
      <div class="container-site grid items-center gap-10 pb-14 pt-10 lg:grid-cols-[minmax(0,1fr)_540px] lg:gap-6 lg:py-16">
        <div class="relative z-[2] min-w-0">
          <p
            v-if="site.availability"
            class="inline-flex items-center gap-2.5 rounded-full border-2 border-primary bg-surface px-3.5 py-1 font-mono text-xs font-bold text-title sm:text-sm"
          >
            <span class="led h-2.5 w-2.5 shrink-0 rounded-full bg-primary" aria-hidden="true"></span>
            {{ site.availability }}
          </p>

          <h1 class="mt-4 font-display text-[56px] font-bold leading-[0.95] tracking-tight sm:text-[96px]">{{ site.name }}</h1>

          <!-- Sinusoïde : petite piste puis onde rouge, un via glisse dessus -->
          <div aria-hidden="true" class="relative mt-3 hidden h-[30px] w-[400px] sm:block">
            <svg width="400" height="30" viewBox="0 0 400 30" class="overflow-visible">
              <path d="M3 15 H25" class="stroke-title" stroke-width="3" fill="none" />
              <path :d="SINE_D" class="stroke-primary" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <span class="ride sine-via" :style="{ offsetPath: `path('${SINE_D}')` }"></span>
          </div>
          <div aria-hidden="true" class="relative mt-2 h-[26px] w-[260px] sm:hidden">
            <svg width="260" height="26" viewBox="0 0 260 26" class="overflow-visible">
              <path d="M2 13 H20" class="stroke-title" stroke-width="3" fill="none" />
              <path :d="SINE_M" class="stroke-primary" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <span class="ride sine-via" :style="{ offsetPath: `path('${SINE_M}')` }"></span>
          </div>

          <p v-if="site.role" class="mt-5 font-display text-xl font-bold text-primary sm:text-2xl">{{ site.role }}</p>
          <p class="mt-3 max-w-xl text-lg font-bold text-primary">{{ site.tagline }}</p>

          <div class="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <button type="button" class="btn btn-primary" @click="openContact">
              <AppIcon name="mail" /> Me contacter
            </button>
            <RouterLink to="/parcours" class="btn">
              Voir mon parcours <AppIcon name="arrow-right" />
            </RouterLink>
            <a
              v-if="site.cv"
              :href="asset(site.cv)"
              target="_blank"
              rel="noopener"
              class="btn"
              :aria-label="`Mon CV (PDF${site.cvSize ? ', ' + site.cvSize : ''}, nouvel onglet)`"
            >
              <AppIcon name="download" /> Mon CV
            </a>
          </div>
        </div>

        <!-- Photo posée sur le circuit (540 × 500, réduit à 70 % sur téléphone) -->
        <div class="relative mx-auto aspect-[540/500] w-full max-w-[378px] sm:max-w-[540px]">
          <HeroCircuit />
          <div
            class="absolute left-1/2 top-1/2 aspect-square w-[55.6%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-[6px] border-title bg-blush"
          >
            <MediaFrame :image="site.photo" label="Photo à venir" eager />
          </div>
        </div>
      </div>
    </section>

    <!-- En bref -->
    <section v-if="site.highlights?.length" class="container-site mt-16" aria-labelledby="en-bref">
      <SectionTitle id="en-bref" tag="X1">En bref</SectionTitle>
      <CircuitBus class="mt-8">
        <ul class="grid gap-6" :class="site.highlights.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-3'">
          <li v-for="(h, i) in site.highlights" :key="h.label" class="card flex flex-col gap-1.5 p-5">
            <div class="mb-2 flex items-center justify-between" aria-hidden="true">
              <svg width="40" height="18" viewBox="0 0 40 18" fill="none" class="stroke-primary" stroke-width="2.5" stroke-linejoin="round">
                <path :d="SYMBOLS[i % SYMBOLS.length]" />
              </svg>
              <span class="font-mono text-xs font-bold text-muted">X1.{{ i + 1 }}</span>
            </div>
            <span class="eyebrow">{{ h.label }}</span>
            <span class="font-bold text-title">{{ h.value }}</span>
          </li>
        </ul>
      </CircuitBus>
    </section>

    <!-- Projets mis en avant -->
    <section class="container-site mt-20" aria-labelledby="projets-titre">
      <SectionTitle id="projets-titre" tag="X2" kicker="Projets">
        Quelques réalisations
        <template #actions>
          <RouterLink to="/projets" class="btn btn-tous">
            Tous les projets <AppIcon name="arrow-right" />
          </RouterLink>
        </template>
      </SectionTitle>
      <CircuitBus class="mt-8">
        <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <ProjectCard v-for="(p, i) in featuredProjects" :key="p.slug" :project="p" :index="i" />
        </div>
      </CircuitBus>
    </section>
  </div>
</template>

<style scoped>
.sine-via {
  position: absolute;
  left: 0;
  top: 0;
  width: 14px;
  height: 14px;
  border-radius: 9999px;
  border: 2.5px solid rgb(var(--c-title));
  background: rgb(var(--c-surface));
  offset-anchor: center;
}
.btn-tous {
  --sh: rgb(var(--c-title));
}
</style>
