<script setup>
// Carrousel : une image à la fois (folios, séries de schémas).
// - cadre de hauteur fixe (16:10), image entière sur fond blanc ;
// - boutons précédent / suivant, compteur « 3 / 8 », légende ;
// - balayage au doigt, flèches du clavier quand le carrousel a le focus ;
// - clic sur l'image : agrandissement (événement open) ;
// - vignettes cliquables sous le carrousel ;
// - sans animation si l'utilisateur a demandé de réduire les animations.
import { computed, ref } from 'vue'
import { asset } from '../utils/typo'
import AppIcon from './AppIcon.vue'

const props = defineProps({
  images: { type: Array, required: true },
  label: { type: String, default: 'Images' },
})
const emit = defineEmits(['open'])

const index = ref(0)
const direction = ref(1)
const current = computed(() => props.images[index.value])
const n = computed(() => props.images.length)

function go(step) {
  direction.value = step > 0 ? 1 : -1
  index.value = (index.value + step + n.value) % n.value
}
function show(i) {
  if (i === index.value) return
  direction.value = i > index.value ? 1 : -1
  index.value = i
}
function onKey(e) {
  if (e.key === 'ArrowRight') { e.preventDefault(); go(1) }
  if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
}

// Balayage au doigt
let startX = null
let startY = null
function onTouchStart(e) {
  startX = e.touches[0].clientX
  startY = e.touches[0].clientY
}
function onTouchEnd(e) {
  if (startX == null) return
  const dx = e.changedTouches[0].clientX - startX
  const dy = e.changedTouches[0].clientY - startY
  startX = null
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1)
}
</script>

<template>
  <section
    class="frame p-3 sm:p-4"
    role="region"
    aria-roledescription="carrousel"
    :aria-label="label"
    tabindex="0"
    @keydown="onKey"
  >
    <!-- Image affichée -->
    <div
      class="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-paper"
      @touchstart.passive="onTouchStart"
      @touchend="onTouchEnd"
    >
      <Transition :name="direction > 0 ? 'slide-next' : 'slide-prev'">
        <button
          :key="current.src"
          type="button"
          class="absolute inset-0 block h-full w-full cursor-zoom-in p-2 sm:p-3"
          @click="emit('open', current.src)"
        >
          <img
            :src="asset(current.src)"
            :alt="current.alt ?? ''"
            :width="current.w"
            :height="current.h"
            loading="lazy"
            decoding="async"
            class="h-full w-full object-contain"
          />
          <span class="sr-only">Agrandir l’image</span>
        </button>
      </Transition>

      <button
        type="button"
        class="carousel-btn left-2"
        aria-label="Image précédente"
        @click="go(-1)"
      >
        <AppIcon name="chevron-left" />
      </button>
      <button
        type="button"
        class="carousel-btn right-2"
        aria-label="Image suivante"
        @click="go(1)"
      >
        <AppIcon name="chevron-right" />
      </button>
    </div>

    <!-- Compteur et légende -->
    <div class="mt-3 flex items-baseline gap-3 px-1">
      <p class="shrink-0 text-sm font-bold text-title" aria-live="polite">
        {{ index + 1 }} / {{ n }}<span class="sr-only"> : {{ current.caption ?? current.alt }}</span>
      </p>
      <p v-if="current.caption" class="text-sm text-muted" aria-hidden="true">{{ current.caption }}</p>
    </div>

    <!-- Vignettes -->
    <ul class="mt-3 flex gap-2 overflow-x-auto pb-1" aria-label="Choisir une image">
      <li v-for="(img, i) in images" :key="img.src" class="shrink-0">
        <button
          type="button"
          class="block h-14 w-20 overflow-hidden rounded-lg border-2 bg-paper p-0.5 transition-colors sm:h-16 sm:w-24"
          :class="i === index ? 'border-primary' : 'border-line hover:border-primary/60'"
          :aria-label="`Image ${i + 1} : ${img.caption ?? img.alt}`"
          :aria-current="i === index ? 'true' : undefined"
          @click="show(i)"
        >
          <img :src="asset(img.src)" alt="" loading="lazy" decoding="async" class="h-full w-full object-contain" />
        </button>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.carousel-btn {
  @apply absolute top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-lg bg-surface text-title;
  border: 2px solid rgb(var(--c-title));
  box-shadow: 3px 3px 0 rgb(var(--c-primary));
  transition:
    margin 0.12s ease,
    box-shadow 0.12s ease;
}
.carousel-btn:hover {
  margin: 2px 0 0 2px;
  box-shadow: 1px 1px 0 rgb(var(--c-primary));
}
.carousel-btn:active {
  margin: 3px 0 0 3px;
  box-shadow: 0 0 0 rgb(var(--c-primary));
}
@media (prefers-reduced-motion: reduce) {
  .carousel-btn,
  .carousel-btn:hover,
  .carousel-btn:active {
    transition: none;
  }
}

.slide-next-enter-active,
.slide-next-leave-active,
.slide-prev-enter-active,
.slide-prev-leave-active {
  transition:
    transform 0.25s ease,
    opacity 0.25s ease;
}
.slide-next-enter-from,
.slide-prev-leave-to {
  transform: translateX(6%);
  opacity: 0;
}
.slide-next-leave-to,
.slide-prev-enter-from {
  transform: translateX(-6%);
  opacity: 0;
}
@media (prefers-reduced-motion: reduce) {
  .slide-next-enter-active,
  .slide-next-leave-active,
  .slide-prev-enter-active,
  .slide-prev-leave-active {
    transition: none;
  }
}
</style>
