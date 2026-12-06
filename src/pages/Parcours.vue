<script setup>
import { site, timeline, jobs, alternance, competences, tools } from '../content'
import { asset } from '../utils/typo'
import AppIcon from '../components/AppIcon.vue'
import SectionTitle from '../components/circuit/SectionTitle.vue'
import CircuitBus from '../components/circuit/CircuitBus.vue'
import Junction from '../components/circuit/Junction.vue'

const KINDS = {
  formation: { label: 'Formation', filled: false, badge: 'bg-perso text-perso-ink' },
  experience: { label: 'Expérience', filled: true, badge: 'bg-pro text-pro-ink' },
}
const kind = (k) => KINDS[k] ?? KINDS.experience
</script>

<template>
  <div class="container-site pt-10 md:pt-16">
    <header>
      <SectionTitle as="h1" tag="X4" kicker="Parcours">Formation et expériences</SectionTitle>
      <p v-if="site.parcoursIntro" class="mt-4 max-w-2xl text-lg">{{ site.parcoursIntro }}</p>
    </header>

    <!-- Frise : un morceau de circuit, une piste verticale avec un via par
         étape (rouge : expérience, crème : formation) -->
    <ol data-circuit class="relative ml-[9px] mt-12 max-w-3xl space-y-8 border-l-[3px] border-title pl-8 sm:pl-10">
      <li v-for="(item, i) in timeline" :key="i" class="relative">
        <!-- Branchement (médiane y = 34,5 px) depuis la piste de la frise ;
             point centré sur la médiane de la piste verticale (bordure de 3 px) -->
        <span aria-hidden="true" class="absolute -left-8 top-[33px] h-[3px] w-8 bg-title sm:-left-10 sm:w-10"></span>
        <span aria-hidden="true" class="absolute -left-8 top-[34.5px] h-0 w-0 sm:-left-10">
          <Junction x="-1.5px" y="0px" :filled="kind(item.kind).filled" :size="19" />
        </span>

        <div class="card p-7">
          <div class="flex flex-wrap items-center gap-2 text-sm">
            <span class="rounded-full px-2.5 py-0.5 font-mono text-xs font-bold" :class="kind(item.kind).badge">
              {{ kind(item.kind).label }}
            </span>
            <span class="chip">{{ item.period }}</span>
          </div>
          <h2 class="mt-3 font-display text-2xl font-bold">{{ item.title }}</h2>
          <p v-if="item.place" class="text-muted">{{ item.place }}</p>
          <p v-if="item.description" class="text-justify-md mt-3">{{ item.description }}</p>
          <ul v-if="item.points?.length" class="mt-3 space-y-1.5">
            <li v-for="pt in item.points" :key="pt" class="flex gap-2">
              <span class="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true"></span>
              <span>{{ pt }}</span>
            </li>
          </ul>
        </div>
      </li>
    </ol>

    <!-- Alternance : missions -->
    <section v-if="alternance?.missions?.length" id="alternance" class="mt-20 scroll-mt-24" aria-labelledby="alternance-titre">
      <SectionTitle id="alternance-titre" tag="X4.1">{{ alternance.title }}</SectionTitle>
      <p v-if="alternance.intro" class="eyebrow mt-2 pl-[54px] sm:pl-[88px]">{{ alternance.intro }}</p>
      <p v-if="alternance.place" class="mt-3 text-lg">{{ alternance.place }}</p>

      <figure v-if="alternance.video?.src" class="frame mt-8 max-w-3xl overflow-hidden p-3">
        <video
          :src="asset(alternance.video.src)"
          :poster="alternance.video.poster ? asset(alternance.video.poster) : undefined"
          controls
          preload="none"
          playsinline
          class="aspect-video w-full rounded-md bg-title"
        >
          Votre navigateur ne peut pas lire cette vidéo.
        </video>
        <figcaption v-if="alternance.video.title" class="px-2 pt-2 text-sm text-muted">{{ alternance.video.title }}</figcaption>
      </figure>

      <CircuitBus class="mt-8">
        <ul class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <li v-for="m in alternance.missions" :key="m.title" class="card p-7">
            <h3 class="font-display text-xl font-bold">{{ m.title }}</h3>
            <p class="text-justify-md mt-2">{{ m.body }}</p>
          </li>
        </ul>
      </CircuitBus>
    </section>

    <!-- Jobs étudiants : cartes compactes, plus discrètes que la frise -->
    <section v-if="jobs.length" class="mt-20" aria-labelledby="jobs-titre">
      <SectionTitle id="jobs-titre" tag="X4.2" kicker="En parallèle des études">Jobs étudiants</SectionTitle>
      <ul class="mt-8 grid gap-4 md:grid-cols-2">
        <li v-for="(job, i) in jobs" :key="i" class="rounded-lg border-2 border-title/25 bg-surface/70 p-5">
          <div class="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
            <h3 class="font-sans text-base font-bold leading-snug text-title">{{ job.title }}</h3>
            <span class="shrink-0 rounded bg-tag px-2 py-0.5 font-mono text-xs font-bold text-tag-ink">{{ job.period }}</span>
          </div>
          <p v-if="job.place || job.rhythm" class="mt-1 text-sm text-muted">
            <span v-if="job.place">{{ job.place }}</span><span v-if="job.place && job.rhythm"> · </span
            ><span v-if="job.rhythm">{{ job.rhythm }}</span>
          </p>
          <p v-for="pt in job.points" :key="pt" class="mt-2 text-sm">{{ pt }}</p>
        </li>
      </ul>
    </section>

    <!-- Lien vers la page Compétences -->
    <section v-if="competences.length" class="mt-20" aria-label="Compétences">
      <RouterLink
        to="/competences"
        class="card card-pro press group flex items-center justify-between gap-4 p-7 no-underline md:p-9"
      >
        <span class="font-display text-2xl font-bold text-title group-hover:text-primary">Mes compétences du BUT GEII, avec mes preuves</span>
        <AppIcon name="arrow-right" class="shrink-0 text-2xl text-link transition-transform group-hover:translate-x-1" />
      </RouterLink>
    </section>

    <!-- Outils -->
    <section v-if="tools.length" class="mt-16" aria-labelledby="outils-titre">
      <SectionTitle id="outils-titre" tag="X4.3">Outils et logiciels</SectionTitle>
      <div class="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div v-for="group in tools" :key="group.title" class="card p-7">
          <h3 class="eyebrow">{{ group.title }}</h3>
          <ul class="mt-3 flex flex-wrap gap-2">
            <li v-for="s in group.items" :key="s" class="rounded bg-tag px-2.5 py-1 font-mono text-sm font-bold text-tag-ink">
              {{ s }}
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- CV -->
    <section class="mt-16">
      <div class="card card-pro flex flex-col items-start gap-5 p-7 sm:flex-row sm:items-center sm:justify-between md:p-9">
        <div>
          <h2 class="font-display text-2xl font-bold">Mon CV</h2>
          <p class="mt-1 text-muted">Toutes ces informations sur une page, en PDF.</p>
        </div>
        <a v-if="site.cv" :href="asset(site.cv)" class="btn btn-primary" download>
          <AppIcon name="download" /> Télécharger le CV (PDF<template v-if="site.cvSize">, {{ site.cvSize }}</template>)
        </a>
        <span v-else class="btn" aria-disabled="true">CV bientôt disponible</span>
      </div>
    </section>
  </div>
</template>
