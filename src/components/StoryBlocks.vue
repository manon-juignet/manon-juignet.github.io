<script setup>
// « En détail » : un bloc par paragraphe, numéroté, avec ses images.
// Texte : body, puis list (liste à puces) et after (paragraphe), facultatifs.
// Ordinateur : texte et images côte à côte, en alternant gauche / droite.
// Téléphone : images sous le texte.
// Plus de 3 images (ex. folios) : grille compacte de vignettes sous le texte.
// Un cadre « image à venir » (placeholder) s'affiche sans être cliquable.
// layout: 'carousel' : texte en pleine largeur, puis un carrousel d'images.
// Le clic y ouvre l'agrandissement limité aux images du carrousel.
import { asset } from '../utils/typo'
import MediaFigure from './MediaFigure.vue'
import MediaCarousel from './MediaCarousel.vue'
import Via from './circuit/Via.vue'

defineProps({
  // [{ title, body, media: [{ type: 'image', image } | { type: 'video', video }] }]
  items: { type: Array, required: true },
})
defineEmits(['open'])

const isWide = (img) => img.kind === 'schema' && img.w / img.h >= 1.4
const full = (m) => m.type === 'video' || (!m.image.placeholder && isWide(m.image))
// Côte à côte jusqu'à 3 vraies images (un cadre « à venir » ne compte pas)
const carousel = (item) => item.layout === 'carousel' && item.media.some((m) => m.type === 'image' && !m.image.placeholder)
const carouselImages = (item) => item.media.filter((m) => m.type === 'image' && !m.image.placeholder).map((m) => m.image)
const side = (item) => !carousel(item) && item.media.length > 0 && item.media.filter((m) => !m.image?.placeholder).length <= 3
// Pleine largeur : image seule, schéma large, ou dernière image restée seule
// sur sa ligne (nombre impair d'images en demi-largeur).
function spansFull(media, m) {
  if (media.length === 1 || full(m)) return true
  const halves = media.filter((x) => !full(x))
  return halves.length % 2 === 1 && halves[halves.length - 1] === m
}
</script>

<template>
  <ol class="space-y-12">
    <li v-for="(item, i) in items" :key="item.title">
      <!-- Titre du bloc, branché sur le fil rouge : via, repère 01, 02… -->
      <div class="relative mb-4 flex min-h-[40px] items-start">
        <div aria-hidden="true" class="trunk-branch absolute top-[18.5px] h-[3px] bg-title" style="left: calc(-1 * var(--gap)); width: var(--gap)"></div>
        <span aria-hidden="true" class="trunk-branch absolute top-[13.5px]" style="left: calc(-1 * var(--gap) - 6.5px)"><Via filled /></span>
        <div aria-hidden="true" class="flex h-10 shrink-0 items-center">
          <span class="h-[3px] w-4 bg-title sm:w-6"></span>
          <Via />
          <span class="h-[3px] w-2 bg-title"></span>
          <span class="chip mr-3">{{ String(i + 1).padStart(2, '0') }}</span>
        </div>
        <h3 class="py-1.5 font-display text-2xl font-bold leading-tight">{{ item.title }}</h3>
      </div>
      <div
        :class="
          side(item)
            ? 'grid items-start gap-5 md:grid-cols-2 md:gap-8'
            : 'space-y-5'
        "
      >
        <!-- Texte -->
        <div
          class="card relative overflow-hidden p-6"
          :class="[i % 2 ? 'md:order-last' : '', !item.media.length ? 'max-w-3xl' : '', side(item) ? 'md:sticky md:top-24' : '']"
        >
          <p v-if="item.body" class="text-justify-md relative">{{ item.body }}</p>
          <!-- Liste à puces facultative : alignée à gauche, jamais justifiée -->
          <ul v-if="item.list?.length" class="relative mt-2 space-y-1.5 text-left">
            <li v-for="el in item.list" :key="el" class="flex gap-2.5">
              <span class="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true"></span>
              <span>{{ el }}</span>
            </li>
          </ul>
          <p v-if="item.after" class="text-justify-md relative mt-2">{{ item.after }}</p>
        </div>

        <!-- Images (1 à 3) à côté du texte -->
        <div v-if="side(item)" class="grid gap-4 sm:grid-flow-row-dense sm:grid-cols-2">
          <template v-for="m in item.media" :key="m.type === 'video' ? m.video.src : m.image.src ?? m.image.name">
            <figure v-if="m.type === 'video'" class="card overflow-hidden p-2 sm:col-span-2">
              <video
                :src="asset(m.video.src)"
                :poster="m.video.poster ? asset(m.video.poster) : undefined"
                controls
                preload="none"
                playsinline
                class="aspect-video w-full rounded-2xl bg-title"
              >
                Votre navigateur ne peut pas lire cette vidéo.
              </video>
              <figcaption v-if="m.video.caption" class="px-1.5 pb-1 pt-2 text-sm text-muted">{{ m.video.caption }}</figcaption>
            </figure>
            <div v-else :class="spansFull(item.media, m) ? 'sm:col-span-2' : ''">
              <MediaFigure :image="m.image" @open="$emit('open', $event)" />
            </div>
          </template>
        </div>

        <!-- Carrousel en pleine largeur sous le texte -->
        <MediaCarousel
          v-else-if="carousel(item)"
          :images="carouselImages(item)"
          :label="`Images : ${item.title}`"
          @open="$emit('open', $event, carouselImages(item))"
        />

        <!-- Plus de 3 images : vignettes compactes -->
        <ul v-else-if="item.media.length" class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          <li v-for="m in item.media" :key="m.image.src ?? m.image.name">
            <MediaFigure :image="m.image" compact @open="$emit('open', $event)" />
          </li>
        </ul>
      </div>
    </li>
  </ol>
</template>
