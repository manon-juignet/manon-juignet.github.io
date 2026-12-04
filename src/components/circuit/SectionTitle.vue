<script setup>
// Titre de section branché sur le fil rouge : branchement depuis le fil
// (via rouge), petite piste avec un via, repère mono (X1, C2…), puis le titre.
// Emplacement « actions » à droite (ex. bouton « Tous les projets »).
import Via from './Via.vue'

defineProps({
  tag: { type: String, default: '' }, // repère : X1, X2, C1…
  id: { type: String, default: undefined }, // id du titre (aria-labelledby)
  as: { type: String, default: 'h2' },
  kicker: { type: String, default: '' }, // sur-titre (eyebrow) au-dessus
})
</script>

<template>
  <div>
  <p v-if="kicker" class="eyebrow mb-1 pl-[54px] sm:pl-[88px]">{{ kicker }}</p>
  <div class="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
    <div class="relative flex min-h-[50px] min-w-0 items-start md:min-h-16">
      <!-- Branchement depuis le fil rouge, centré sur la première ligne -->
      <div aria-hidden="true" class="trunk-branch absolute top-[23.5px] h-[3px] bg-title md:top-[30.5px]" style="left: calc(-1 * var(--gap)); width: var(--gap)"></div>
      <span aria-hidden="true" class="trunk-branch absolute top-[18.5px] md:top-[25.5px]" style="left: calc(-1 * var(--gap) - 6.5px)">
        <Via filled />
      </span>
      <!-- Petite piste, via, repère -->
      <div aria-hidden="true" class="flex h-[50px] shrink-0 items-center md:h-16">
        <span class="h-[3px] w-6 bg-title sm:w-11"></span>
        <Via />
        <span class="ml-2 h-[3px] w-2 bg-title sm:w-3"></span>
        <span v-if="tag" class="chip ml-0 mr-3">{{ tag }}</span>
      </div>
      <component
        :is="as"
        :id="id"
        class="min-w-0 py-[7px] font-display text-[28px] font-bold leading-[1.1] [overflow-wrap:anywhere] min-[380px]:py-[7px] min-[380px]:text-[32px] md:text-[46px]"
      >
        <slot />
      </component>
    </div>
    <div v-if="$slots.actions" class="flex items-center md:h-16">
      <slot name="actions" />
    </div>
  </div>
  </div>
</template>
