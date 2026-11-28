<script setup>
// Agrandissement plein écran d'une image, avec <dialog> natif :
// Échap ferme, le focus reste dans la boîte et revient au déclencheur.
// Flèches gauche / droite : image précédente / suivante.
// L'image tient entièrement dans l'écran ; un clic (ou un toucher)
// l'affiche en taille réelle avec défilement, un second clic la réajuste.
import { ref, computed, watch, nextTick } from 'vue'
import { asset } from '../utils/typo'
import AppIcon from './AppIcon.vue'

const props = defineProps({
  images: { type: Array, required: true },
  // Index de l'image ouverte, ou null quand la boîte est fermée
  index: { type: Number, default: null },
})
const emit = defineEmits(['update:index'])

const dialog = ref(null)
const closeBtn = ref(null)
const scroller = ref(null)
const zoomed = ref(false)
let opener = null

const current = computed(() => (props.index == null ? null : props.images[props.index]))
const many = computed(() => props.images.length > 1)

watch(
  () => props.index,
  async (i, before) => {
    zoomed.value = false
    const el = dialog.value
    if (!el) return
    if (i != null && before == null) {
      opener = document.activeElement
      el.showModal()
      document.documentElement.style.overflow = 'hidden'
      await nextTick()
      closeBtn.value?.focus()
    } else if (i == null && el.open) {
      el.close()
    }
  },
)

function close() {
  emit('update:index', null)
}
function onClose() {
  document.documentElement.style.overflow = ''
  if (props.index != null) emit('update:index', null)
  opener?.focus?.()
  opener = null
}
function go(step) {
  const n = props.images.length
  emit('update:index', (props.index + step + n) % n)
}
function onKey(e) {
  if (!many.value) return
  if (e.key === 'ArrowRight') { e.preventDefault(); go(1) }
  if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
}
// Clic sur le fond (hors de l'image et des boutons) : fermeture
function onBackdrop(e) {
  if (e.target === e.currentTarget || e.target.dataset.backdrop !== undefined) close()
}

// Zoom : on garde sous le doigt le point touché
async function toggleZoom(e) {
  // Clic de souris ou toucher à côté de l'image : on ferme (comme le fond).
  // Clavier (Entrée, Espace : e.detail vaut 0) : on bascule le zoom.
  if (e.detail > 0 && e.target.tagName !== 'IMG') return close()
  const img = e.currentTarget.querySelector('img')
  const r = img.getBoundingClientRect()
  const fx = e.clientX ? (e.clientX - r.left) / r.width : 0.5
  const fy = e.clientY ? (e.clientY - r.top) / r.height : 0.5
  zoomed.value = !zoomed.value
  if (!zoomed.value) return
  await nextTick()
  const s = scroller.value
  if (!s) return
  s.scrollLeft = fx * s.scrollWidth - s.clientWidth / 2
  s.scrollTop = fy * s.scrollHeight - s.clientHeight / 2
}
</script>

<template>
  <dialog
    ref="dialog"
    class="lightbox"
    :aria-label="current ? `Image agrandie : ${current.caption ?? current.alt}` : 'Image agrandie'"
    @close="onClose"
    @cancel.prevent="close"
    @keydown="onKey"
    @click="onBackdrop"
  >
    <div v-if="current" class="flex h-full w-full flex-col" data-backdrop>
      <div class="flex shrink-0 items-center justify-between gap-3 p-2 text-on-wine sm:p-3" data-backdrop>
        <p v-if="many" class="pl-2 text-sm font-bold" aria-live="polite">{{ index + 1 }} / {{ images.length }}</p>
        <span v-else></span>
        <button ref="closeBtn" type="button" class="lightbox-btn" @click="close">
          <AppIcon name="close" /><span class="sr-only">Fermer</span>
        </button>
      </div>

      <!-- Zone de l'image : hauteur restante, l'image n'en dépasse jamais en mode ajusté -->
      <div
        ref="scroller"
        class="relative min-h-0 flex-1 px-2 sm:px-16"
        :class="zoomed ? 'overflow-auto' : 'flex items-center justify-center overflow-hidden'"
        data-backdrop
      >
        <button
          type="button"
          class="block rounded-lg"
          :class="zoomed ? 'm-auto cursor-zoom-out' : 'flex h-full w-full items-center justify-center cursor-zoom-in'"
          :aria-pressed="zoomed"
          @click.stop="toggleZoom"
        >
          <img
            :src="asset(current.src)"
            :alt="current.alt ?? ''"
            :width="current.w"
            :height="current.h"
            class="block rounded-lg"
            :class="[
              zoomed ? 'max-h-none max-w-none' : 'max-h-full max-w-full object-contain',
              current.kind === 'schema' ? 'bg-paper p-1 sm:p-2' : '',
            ]"
          />
          <span class="sr-only">{{ zoomed ? 'Ajuster à l’écran' : 'Afficher en taille réelle' }}</span>
        </button>
      </div>

      <div class="shrink-0 px-4 pb-3 pt-2 text-center text-on-wine" data-backdrop>
        <p v-if="current.caption" class="mx-auto max-w-3xl text-sm sm:text-base">{{ current.caption }}</p>
        <p class="mt-0.5 text-xs opacity-80" aria-hidden="true">
          <span class="[@media(hover:hover)]:hidden">Touchez</span><span class="hidden [@media(hover:hover)]:inline">Cliquez sur</span>
          {{ zoomed ? 'l’image pour l’ajuster à l’écran' : 'l’image pour l’afficher en taille réelle' }}
        </p>
      </div>

      <template v-if="many">
        <button type="button" class="lightbox-btn lightbox-nav left-2 sm:left-4" @click="go(-1)">
          <AppIcon name="chevron-left" /><span class="sr-only">Image précédente</span>
        </button>
        <button type="button" class="lightbox-btn lightbox-nav right-2 sm:right-4" @click="go(1)">
          <AppIcon name="chevron-right" /><span class="sr-only">Image suivante</span>
        </button>
      </template>
    </div>
  </dialog>
</template>
