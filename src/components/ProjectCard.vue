<script setup>
// Carte projet en relief : repère P1, P2… sur l'image, filet sous l'image,
// petite piste coudée terminée par un via rouge, étiquettes mono.
// Toute la carte est un lien (elle s'enfonce au survol).
import TypeBadge from './TypeBadge.vue'
import MediaFrame from './MediaFrame.vue'
import AppIcon from './AppIcon.vue'

defineProps({
  project: { type: Object, required: true },
  index: { type: Number, default: null }, // position, pour le repère P1, P2…
})
</script>

<template>
  <article class="card card-pro press group relative flex flex-col overflow-hidden">
    <div class="relative aspect-[4/3] overflow-hidden border-b-2 border-title bg-surface">
      <MediaFrame :image="project.image" />
      <span v-if="index !== null" class="chip absolute left-3 top-3">P{{ index + 1 }}</span>
      <svg
        aria-hidden="true"
        width="130"
        height="56"
        viewBox="0 0 130 56"
        class="absolute -bottom-[2px] right-0 overflow-visible text-title"
      >
        <path d="M0 54 H54 L74 34 H112" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" />
        <circle cx="54" cy="54" r="5" class="fill-surface" stroke="currentColor" stroke-width="2.5" />
        <circle cx="116" cy="34" r="7" class="fill-primary" stroke="currentColor" stroke-width="2.5" />
      </svg>
    </div>

    <div class="flex flex-1 flex-col gap-3 p-5">
      <div class="flex flex-wrap items-center gap-2 text-sm text-muted">
        <TypeBadge :type="project.type" />
        <span class="font-mono text-xs">{{ project.context }}</span>
      </div>

      <h3 class="font-display text-xl font-bold leading-snug">
        <RouterLink
          :to="`/projets/${project.slug}`"
          class="text-title no-underline after:absolute after:inset-0 after:content-[''] group-hover:text-primary"
        >
          {{ project.title }}
        </RouterLink>
      </h3>

      <p class="text-[0.98rem]">{{ project.summary }}</p>

      <ul class="mt-auto flex flex-wrap gap-1.5 pt-2" aria-label="Outils et méthodes">
        <li
          v-for="tag in project.tags"
          :key="tag"
          class="inline-flex items-center gap-1.5 rounded bg-tag px-2 py-0.5 font-mono text-xs font-bold text-tag-ink"
        >
          <span class="h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden="true"></span>{{ tag }}
        </li>
      </ul>

      <p class="flex items-center gap-1 text-sm font-bold text-link" aria-hidden="true">
        Voir le projet <AppIcon name="arrow-right" class="transition-transform group-hover:translate-x-1" />
      </p>
    </div>
  </article>
</template>
