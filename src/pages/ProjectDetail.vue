<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { findProject, findCompetence, neighbours } from '../content'
import { asset } from '../utils/typo'
import TypeBadge from '../components/TypeBadge.vue'
import MediaFrame from '../components/MediaFrame.vue'
import StoryBlocks from '../components/StoryBlocks.vue'
import ProjectGallery from '../components/ProjectGallery.vue'
import ImageLightbox from '../components/ImageLightbox.vue'
import AppIcon from '../components/AppIcon.vue'
import SectionTitle from '../components/circuit/SectionTitle.vue'
import NotFound from './NotFound.vue'

const route = useRoute()
const project = computed(() => findProject(route.params.slug))
const nav = computed(() => neighbours(route.params.slug))
const details = computed(() => project.value?.details ?? {})
// Cadre d'en-tête :
// - photo plus large que 16:9 (ex. 3:1) : cadre pleine largeur, aux
//   proportions de la photo ;
// - photo plus étroite (carrée, portrait) : cadre aux proportions de la
//   photo, centré, haut de 520 px au plus, et jamais plus de 1,5 fois la
//   largeur réelle de l'image, pour qu'elle reste nette ;
// - sans image : cadre 16:9 « image à venir ».
const COVER_MAX_H = 520
const COVER_PAD = 26 // padding (2 × 12 px) + bordure (2 × 1 px)
const cover = computed(() => {
  const img = project.value?.image
  const r = img?.w && img?.h ? img.w / img.h : 0
  if (!img?.src || !r) return { frame: { aspectRatio: '16 / 9' }, inner: null, narrow: false }
  if (r >= 16 / 9) return { frame: { aspectRatio: `${img.w} / ${img.h}` }, inner: null, narrow: false }
  const width = Math.round(Math.min(img.w * 1.5, COVER_MAX_H * r)) + COVER_PAD
  return { frame: { maxWidth: `min(100%, ${width}px)` }, inner: { aspectRatio: `${img.w} / ${img.h}` }, narrow: true }
})

// Nom de fichier d'un chemin : 'images/projets/x/photo.webp' → 'photo.webp'
const fileName = (src) => src?.split('/').pop()

// Blocs « En détail » avec leurs images (champ images : noms de fichiers)
const story = computed(() => {
  const p = project.value
  if (!p) return []
  const gallery = p.gallery ?? []
  return (details.value.story ?? []).map((item) => ({
    ...item,
    media: (item.images ?? [])
      .map((name) => {
        if (p.video?.src && fileName(p.video.src) === name) return { type: 'video', video: p.video }
        const image = gallery.find((g) => fileName(g.src ?? g.name) === name)
        return image ? { type: 'image', image } : null
      })
      .filter(Boolean),
  }))
})

const key = (m) => (m.type === 'video' ? m.video.src : m.image.src ?? m.image.name)
const used = computed(() => new Set(story.value.flatMap((it) => it.media.map(key))))
// Galerie du bas : seulement les images non utilisées dans les blocs
const leftover = computed(() => (project.value?.gallery ?? []).filter((g) => !used.value.has(g.src ?? g.name)))
const leftoverVideo = computed(() => (project.value?.video?.src && !used.value.has(project.value.video.src) ? project.value.video : null))

// Toutes les images de la page, dans l'ordre de lecture, pour l'agrandissement
const allImages = computed(() => {
  // Les cadres « image à venir » (placeholder) ne sont pas agrandissables
  const list = [...story.value.flatMap((it) => it.media.filter((m) => m.type === 'image').map((m) => m.image)), ...leftover.value].filter(
    (g) => !g.placeholder,
  )
  const cover = project.value?.image
  if (cover?.src && !list.some((g) => g.src === cover.src)) list.unshift(cover)
  return list
})
const open = ref(null)
// Images parcourues dans l'agrandissement : toute la page, ou seulement
// celles d'un carrousel quand on l'ouvre depuis le carrousel
const lightboxImages = ref([])
const openAt = (src, group = null) => {
  lightboxImages.value = group ?? allImages.value
  const i = lightboxImages.value.findIndex((g) => g.src === src)
  open.value = i >= 0 ? i : null
}
watch(() => route.params.slug, () => (open.value = null))

// Compétences mobilisées, avec le lien vers leur section
const skills = computed(() =>
  (project.value?.skills ?? []).map((s) => ({ ...s, competence: findCompetence(s.name) })),
)
</script>

<template>
  <article v-if="project" class="pt-8 md:pt-12">
    <!-- En-tête -->
    <header class="container-site">
      <div class="card p-6 md:p-8">
        <RouterLink to="/projets" class="inline-flex items-center gap-1 font-mono text-sm font-bold">
          <AppIcon name="arrow-left" /> Tous les projets
        </RouterLink>

        <div class="mt-6 flex flex-wrap items-center gap-2 text-sm text-muted">
          <TypeBadge :type="project.type" />
          <span class="font-mono text-xs">{{ project.context }}</span>
        </div>
        <h1 class="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl">{{ project.title }}</h1>
        <p class="mt-4 max-w-2xl text-lg">{{ project.summary }}</p>
        <p v-if="project.team" class="mt-2 text-muted"><span class="font-bold">Équipe :</span> {{ project.team }}</p>

        <div class="mt-6 flex flex-wrap items-center gap-3">
          <ul class="flex flex-wrap gap-1.5" aria-label="Outils et méthodes">
            <li
              v-for="tag in project.tags"
              :key="tag"
              class="inline-flex items-center gap-1.5 rounded bg-tag px-2.5 py-1 font-mono text-sm font-bold text-tag-ink"
            >
              <span class="h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden="true"></span>{{ tag }}
            </li>
          </ul>
          <a v-if="project.github" :href="project.github" target="_blank" rel="noopener" class="btn px-4 py-1.5 text-sm">
            <AppIcon name="code" /> Voir le code
            <span class="sr-only">(nouvel onglet)</span>
          </a>
        </div>
      </div>
    </header>

    <!-- Image principale : un clic l'agrandit (masquée avec hideCover) -->
    <div v-if="!project.hideCover" class="container-site mt-10">
      <div
        class="card overflow-hidden p-3"
        :class="cover.narrow ? 'mx-auto' : ''"
        :style="cover.frame"
      >
        <button
          v-if="project.image?.src"
          type="button"
          class="block w-full cursor-zoom-in overflow-hidden rounded-md"
          :class="cover.inner ? '' : 'h-full'"
          :style="cover.inner"
          @click="openAt(project.image.src)"
        >
          <MediaFrame :image="project.image" eager contain />
          <span class="sr-only">Agrandir l’image</span>
        </button>
        <div v-else class="h-full overflow-hidden rounded-md">
          <MediaFrame :image="project.image" eager contain />
        </div>
      </div>
    </div>

    <!-- En détail : chaque paragraphe avec ses images -->
    <section v-if="story.length" class="container-site mt-16" aria-labelledby="detail-titre">
      <SectionTitle id="detail-titre" tag="X1" kicker="Le projet">En détail</SectionTitle>
      <StoryBlocks class="mt-8" :items="story" @open="openAt" />
    </section>

    <!-- Gros chiffres -->
    <section v-if="details.stats?.length" class="container-site mt-12" aria-label="Chiffres clés">
      <dl class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div v-for="s in details.stats" :key="s.label" class="card stat flex flex-col-reverse gap-1 p-6">
          <dt class="text-on-wine/90">{{ s.label }}</dt>
          <dd class="font-display text-4xl font-bold text-on-wine">{{ s.value }}</dd>
        </div>
      </dl>
    </section>

    <!-- Ce que j'en retiens -->
    <section v-if="details.lesson" class="container-site mt-12">
      <div class="on-dark card lesson relative overflow-hidden p-8 md:p-10">
        <div aria-hidden="true" class="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-primary/30"></div>
        <h2 class="eyebrow relative font-sans text-on-wine">Ce que j’en retiens</h2>
        <p class="relative mt-3 max-w-3xl font-display text-2xl leading-snug text-on-wine">{{ details.lesson }}</p>
      </div>
    </section>

    <!-- Galerie : images restantes (masquée si tout est dans les blocs) -->
    <section v-if="leftover.length || leftoverVideo" class="container-site mt-16" aria-labelledby="galerie-titre">
      <SectionTitle id="galerie-titre" tag="X2" class="mb-8">{{ story.some((it) => it.media.length) ? 'Autres images' : 'Galerie' }}</SectionTitle>
      <figure v-if="leftoverVideo" class="card mb-4 overflow-hidden p-2">
        <video
          :src="asset(leftoverVideo.src)"
          :poster="leftoverVideo.poster ? asset(leftoverVideo.poster) : undefined"
          controls
          preload="none"
          playsinline
          class="aspect-video w-full rounded-2xl bg-title"
        >
          Votre navigateur ne peut pas lire cette vidéo.
        </video>
        <figcaption v-if="leftoverVideo.caption" class="px-2 pb-1 pt-2 text-sm text-muted">{{ leftoverVideo.caption }}</figcaption>
      </figure>
      <ProjectGallery :images="leftover" @open="openAt" />
    </section>

    <!-- Compétences mobilisées -->
    <section v-if="skills.length" class="container-site mt-16" aria-labelledby="skills-titre">
      <SectionTitle id="skills-titre" tag="X3" class="mb-8">Compétences mobilisées</SectionTitle>
      <ul class="grid gap-4 sm:grid-cols-2">
        <li v-for="s in skills" :key="s.name + s.text">
          <RouterLink
            :to="s.competence ? { path: '/competences', hash: `#${s.competence.id}` } : '/competences'"
            class="card press group flex h-full items-start gap-4 p-5 no-underline"
          >
            <span v-if="s.competence" class="chip mt-1 shrink-0" aria-hidden="true">{{ s.competence.code }}</span>
            <span class="flex-1">
              <span class="block font-display text-lg font-bold text-title group-hover:text-primary">{{ s.name }}</span>
              <span class="mt-0.5 block text-ink">{{ s.text }}</span>
            </span>
            <AppIcon name="arrow-right" class="mt-1 text-link transition-transform group-hover:translate-x-1" />
          </RouterLink>
        </li>
      </ul>
    </section>

    <!-- Précédent / suivant -->
    <nav
      v-if="nav.previous || nav.next"
      class="container-site mt-16 grid gap-4 sm:grid-cols-2"
      aria-label="Autres projets"
    >
      <RouterLink
        v-if="nav.previous"
        :to="`/projets/${nav.previous.slug}`"
        class="card press group flex flex-col gap-1 p-5 no-underline"
      >
        <span class="flex items-center gap-1 font-mono text-xs text-muted"><AppIcon name="arrow-left" /> Projet précédent</span>
        <span class="font-display text-lg font-bold text-title group-hover:text-primary">{{ nav.previous.title }}</span>
      </RouterLink>
      <span v-else class="hidden sm:block"></span>
      <RouterLink
        v-if="nav.next"
        :to="`/projets/${nav.next.slug}`"
        class="card press group flex flex-col items-end gap-1 p-5 text-right no-underline"
      >
        <span class="flex items-center gap-1 font-mono text-xs text-muted">Projet suivant <AppIcon name="arrow-right" /></span>
        <span class="font-display text-lg font-bold text-title group-hover:text-primary">{{ nav.next.title }}</span>
      </RouterLink>
    </nav>
    <ImageLightbox v-model:index="open" :images="lightboxImages" />
  </article>

  <NotFound v-else />
</template>

<style scoped>
/* Chiffres clés : cartes en relief rouge foncé, texte crème */
.stat {
  --sh: rgb(var(--c-title));
  background: rgb(var(--c-pro-ink));
}
/* Ce que j'en retiens : aplat bordeaux en relief */
.lesson {
  --sh: rgb(var(--c-primary));
  background: rgb(var(--c-wine));
}
</style>
