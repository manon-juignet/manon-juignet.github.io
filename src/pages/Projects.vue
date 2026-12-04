<script setup>
import { computed, ref } from 'vue'
import { site, projects } from '../content'
import ProjectCard from '../components/ProjectCard.vue'
import SectionTitle from '../components/circuit/SectionTitle.vue'
import CircuitBus from '../components/circuit/CircuitBus.vue'

// Filtres construits à partir du champ `level` des projets (BUT 1, BUT 2…)
const levels = computed(() =>
  [...new Set(projects.map((p) => p.level).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'fr')),
)
const filters = computed(() => [{ value: 'all', label: 'Tous' }, ...levels.value.map((l) => ({ value: l, label: l }))])

const active = ref('all')
const visible = computed(() =>
  active.value === 'all' ? projects : projects.filter((p) => p.level === active.value),
)
const count = (value) => (value === 'all' ? projects.length : projects.filter((p) => p.level === value).length)
</script>

<template>
  <div class="container-site pt-10 md:pt-16">
    <header>
      <SectionTitle as="h1" tag="X2" kicker="Projets">Mes projets</SectionTitle>
      <p v-if="site.projectsIntro" class="mt-4 max-w-2xl text-lg">{{ site.projectsIntro }}</p>
    </header>

    <div v-if="levels.length > 1" class="mt-8 flex flex-wrap gap-3" role="group" aria-label="Filtrer par année">
      <button
        v-for="f in filters"
        :key="f.value"
        type="button"
        class="filter press inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 font-mono text-sm font-bold"
        :class="active === f.value ? 'filter-on bg-primary text-on-primary' : 'bg-surface text-title'"
        :aria-pressed="active === f.value"
        @click="active = f.value"
      >
        {{ f.label }}
        <span class="rounded px-1.5 text-xs" :class="active === f.value ? 'bg-surface text-primary' : 'bg-tag text-tag-ink'">
          {{ count(f.value) }}
        </span>
      </button>
    </div>

    <p class="sr-only" aria-live="polite">{{ visible.length }} projets affichés</p>

    <CircuitBus class="mt-10">
      <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <ProjectCard v-for="(p, i) in visible" :key="p.slug" :project="p" :index="i" />
      </div>
    </CircuitBus>
  </div>
</template>

<style scoped>
/* Filtre en relief : actif rouge */
.filter {
  --sh: rgb(var(--c-primary));
  border: 2px solid rgb(var(--c-title));
  box-shadow: 4px 4px 0 var(--sh);
}
.filter-on {
  --sh: rgb(var(--c-title));
}
</style>
