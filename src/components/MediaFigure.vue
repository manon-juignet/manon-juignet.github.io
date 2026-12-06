<script setup>
// Une image cliquable avec sa légende (ouvre l'agrandissement).
// Photo : recadrée en 4:3 (ou carrée en mode compact).
// Schéma : jamais recadré, à ses proportions, sur fond blanc.
// placeholder: true : cadre « image à venir » avec sa légende, non cliquable.
import { computed } from 'vue'
import MediaFrame from './MediaFrame.vue'
import AppIcon from './AppIcon.vue'

const props = defineProps({
  image: { type: Object, required: true },
  // Vignette compacte (grille de folios) : cadre 4:3, légende courte
  compact: { type: Boolean, default: false },
})
defineEmits(['open'])

const isSchema = computed(() => props.image.kind === 'schema')
const frameStyle = computed(() =>
  isSchema.value && !props.compact && props.image.w && props.image.h
    ? { aspectRatio: `${props.image.w} / ${props.image.h}` }
    : null,
)
</script>

<template>
  <figure class="frame flex h-full flex-col overflow-hidden" :class="compact ? 'p-1.5' : 'p-2'">
    <div v-if="image.placeholder" class="aspect-[4/3] w-full">
      <MediaFrame :image="null" />
    </div>
    <button
      v-else
      type="button"
      class="group relative block w-full overflow-hidden rounded-2xl"
      :class="[isSchema ? 'border border-line' : '', frameStyle ? 'max-h-[34rem]' : 'aspect-[4/3]']"
      :style="frameStyle"
      @click="$emit('open', image.src)"
    >
      <MediaFrame :image="image" />
      <span
        class="absolute bottom-2 right-2 grid place-items-center rounded-full bg-surface/90 text-title shadow-sm transition-transform group-hover:scale-110"
        :class="compact ? 'h-7 w-7 text-sm' : 'h-9 w-9'"
        aria-hidden="true"
      >
        <AppIcon name="expand" />
      </span>
      <span class="sr-only">Agrandir l’image</span>
    </button>
    <figcaption
      v-if="image.caption"
      class="px-1.5 pt-2 text-muted"
      :class="compact ? 'pb-0.5 text-xs leading-snug' : 'pb-1 text-sm'"
    >
      {{ image.caption }}
    </figcaption>
  </figure>
</template>
