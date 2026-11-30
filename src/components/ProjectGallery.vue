<script setup>
// Galerie : les images du projet qui ne sont pas déjà dans « En détail ».
// Un schéma large (format paysage) prend toute la ligne.
import MediaFigure from './MediaFigure.vue'

defineProps({ images: { type: Array, default: () => [] } })
defineEmits(['open'])

const isWide = (img) => img.kind === 'schema' && img.w && img.h && img.w / img.h >= 1.4
</script>

<template>
  <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    <li v-for="img in images" :key="img.src ?? img.name" :class="isWide(img) ? 'sm:col-span-2 lg:col-span-3' : ''">
      <MediaFigure :image="img" @open="$emit('open', $event)" />
    </li>
  </ul>
</template>
