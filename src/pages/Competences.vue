<script setup>
// Page Compétences : les 4 compétences du BUT GEII, chacune avec ses
// niveaux et ses « Je suis capable de… », la preuve en lien et des images.
// Contenu : src/data/competences.js
import { computed, ref } from 'vue'
import { competences, findProject, findImage } from '../content'
import { asset } from '../utils/typo'
import ImageLightbox from '../components/ImageLightbox.vue'
import AppIcon from '../components/AppIcon.vue'
import MediaCarousel from '../components/MediaCarousel.vue'

const accents = ['bg-blush/45', 'bg-sand/45', 'bg-primary/15', 'bg-rose/40']

// Preuve(s) d'une carte → liens
function proofs(item) {
  const list = Array.isArray(item.proof) ? item.proof : item.proof ? [item.proof] : []
  return list.map((p) => {
    if (p.project) {
      const proj = findProject(p.project)
      return { label: proj?.title ?? p.project, to: `/projets/${p.project}`, kind: 'project' }
    }
    return { label: p.label, to: { path: '/parcours', hash: '#alternance' }, kind: 'pro' }
  })
}

// Images de la page (pour l'agrandissement, dans l'ordre de lecture)
const allImages = computed(() =>
  competences.flatMap((c) =>
    c.levels.flatMap((l) => l.items.flatMap((it) => [...(it.images ?? []), ...(it.carousel ?? [])].map(findImage))),
  ),
)
const hasMedia = (it) => (it.images?.length ?? 0) + (it.carousel?.length ?? 0) > 0
// Images marquées small (photo floue) : petites, à côté du texte
const onlySmall = (it) => it.images?.length > 0 && !it.carousel?.length && it.images.map(findImage).every((g) => g.small)
const SMALL_W = 320

// Couleur selon l'année du BUT (champ year du niveau, sinon début de level)
const yearOf = (l) => l.year ?? Number(/BUT\s*(\d)/.exec(l.level)?.[1]) ?? 0
const TITLE = { 1: 'text-but1', 2: 'text-but2', 3: 'text-but3' }
const BADGE = { 1: 'bg-but1-soft text-but1', 2: 'bg-but2-soft text-but2', 3: 'bg-but3 text-on-but3' }
// Cadre d'une image dans une carte : à ses proportions, jamais rognée,
// 360 px de haut au plus (photos en portrait) et jamais plus de 1,5 fois
// sa largeur réelle (petites images), pour qu'elle reste nette.
const MAX_H = 360
function frameStyle(img) {
  if (!img.w || !img.h) return { aspectRatio: '4 / 3' }
  const cap = img.small ? Math.min(SMALL_W, img.w) : img.w * 1.5
  const maxW = Math.round(Math.min(cap, MAX_H * (img.w / img.h)))
  return { aspectRatio: `${img.w} / ${img.h}`, maxWidth: `min(100%, ${maxW}px)` }
}

const open = ref(null)
const openAt = (src) => {
  const i = allImages.value.findIndex((g) => g.src === src)
  open.value = i >= 0 ? i : null
}
</script>

<template>
  <div class="container-site pt-10 md:pt-16">
    <header class="max-w-2xl">
      <p class="eyebrow">Compétences</p>
      <h1 class="mt-1 text-4xl font-semibold sm:text-5xl">Mes compétences du BUT GEII</h1>
    </header>

    <!-- Sommaire -->
    <nav class="mt-10" aria-label="Les 4 compétences">
      <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="(c, i) in competences" :key="c.id">
          <RouterLink
            :to="{ hash: `#${c.id}` }"
            class="card group relative flex h-full flex-col overflow-hidden p-5 no-underline hover:border-primary"
          >
            <div
              aria-hidden="true"
              class="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full"
              :class="accents[i % accents.length]"
            ></div>
            <span class="relative text-sm font-bold text-primary">{{ c.code }}</span>
            <span class="relative mt-1 font-display text-2xl font-semibold text-title group-hover:text-primary">{{ c.name }}</span>
            <span class="relative mt-1 flex-1 text-sm text-muted">{{ c.title }}</span>
            <span class="relative mt-3 flex items-center gap-1 text-sm font-bold text-link">
              Voir les preuves <AppIcon name="arrow-right" class="transition-transform group-hover:translate-x-1" />
            </span>
          </RouterLink>
        </li>
      </ul>
    </nav>

    <!-- Une section par compétence -->
    <section
      v-for="(c, ci) in competences"
      :id="c.id"
      :key="c.id"
      class="mt-20 scroll-mt-24"
      :aria-labelledby="`${c.id}-titre`"
    >
      <div class="flex flex-wrap items-center gap-3">
        <span
          class="grid h-12 w-12 place-items-center rounded-full font-display text-lg font-semibold text-title"
          :class="accents[ci % accents.length]"
          aria-hidden="true"
          >{{ c.code }}</span
        >
        <div>
          <h2 :id="`${c.id}-titre`" class="text-3xl font-semibold sm:text-4xl">
            <span class="sr-only">{{ c.code }} · </span>{{ c.name }}
          </h2>
          <p class="text-muted">{{ c.title }}</p>
        </div>
      </div>

      <div v-for="l in c.levels" :key="l.level" class="mt-8">
        <h3
          class="inline-flex rounded-full px-3 py-1 font-sans text-sm font-bold"
          :class="BADGE[yearOf(l)] ?? 'bg-cours text-cours-ink'"
        >
          {{ l.level }}
        </h3>

        <ul class="mt-4 space-y-5">
          <li v-for="it in l.items" :key="it.claim" class="card p-6">
            <div
              :class="
                !hasMedia(it)
                  ? ''
                  : onlySmall(it)
                    ? 'grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-start'
                    : 'grid gap-6 md:grid-cols-[3fr_2fr] md:items-start'
              "
            >
              <!-- Texte : reste visible à côté des images pendant le défilement (ordinateur) -->
              <div :class="hasMedia(it) ? 'md:sticky md:top-24' : ''">
                <h4 class="font-display text-xl font-semibold leading-snug" :class="TITLE[yearOf(l)] ?? 'text-title'">
                  {{ it.claim }}
                </h4>
                <p class="mt-3 flex flex-wrap items-center gap-2 text-sm">
                  <span class="text-muted">Preuve :</span>
                  <RouterLink
                    v-for="p in proofs(it)"
                    :key="p.label"
                    :to="p.to"
                    class="inline-flex items-center gap-1 rounded-full px-3 py-0.5 font-bold no-underline hover:underline"
                    :class="p.kind === 'pro' ? 'bg-pro text-pro-ink' : 'bg-cours text-cours-ink'"
                  >
                    {{ p.label }} <AppIcon name="arrow-right" />
                  </RouterLink>
                </p>
                <p class="text-justify-md mt-3">{{ it.text }}</p>
                <!-- Liste à puces facultative : alignée à gauche, jamais justifiée -->
                <ul v-if="it.list?.length" class="mt-2 space-y-1.5 text-left">
                  <li v-for="el in it.list" :key="el" class="flex gap-2.5">
                    <span class="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true"></span>
                    <span>{{ el }}</span>
                  </li>
                </ul>
                <p v-if="it.after" class="text-justify-md mt-2">{{ it.after }}</p>
              </div>
              <div v-if="hasMedia(it)" class="grid gap-3" :class="it.images?.length > 1 ? 'sm:grid-cols-2 md:grid-cols-1' : ''">
                <figure
                  v-for="img in (it.images ?? []).map(findImage)"
                  :key="img.src"
                  class="card flex flex-col items-center overflow-hidden p-2"
                  :style="img.small ? { width: `${Math.min(SMALL_W, img.w) + 18}px`, maxWidth: '100%' } : null"
                >
                  <button
                    type="button"
                    class="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl"
                    :class="img.kind === 'schema' ? 'border border-line bg-paper p-1' : ''"
                    :style="frameStyle(img)"
                    @click="openAt(img.src)"
                  >
                    <img
                      :src="asset(img.src)"
                      :alt="img.alt ?? ''"
                      :width="img.w"
                      :height="img.h"
                      loading="lazy"
                      decoding="async"
                      class="h-full w-full object-contain"
                    />
                    <span
                      class="absolute bottom-2 right-2 grid h-8 w-8 place-items-center rounded-full bg-surface/90 text-title shadow-sm transition-transform group-hover:scale-110"
                      aria-hidden="true"
                    >
                      <AppIcon name="expand" />
                    </span>
                    <span class="sr-only">Agrandir l’image</span>
                  </button>
                  <figcaption v-if="img.caption" class="w-full px-1.5 pb-1 pt-2 text-sm text-muted">{{ img.caption }}</figcaption>
                </figure>
                <!-- Carrousel facultatif, sous les autres images -->
                <MediaCarousel
                  v-if="it.carousel?.length"
                  :images="it.carousel.map(findImage)"
                  :label="`Images : ${it.claim}`"
                  class="sm:col-span-2 md:col-span-1"
                  @open="openAt"
                />
              </div>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <ImageLightbox v-model:index="open" :images="allImages" />
  </div>
</template>
