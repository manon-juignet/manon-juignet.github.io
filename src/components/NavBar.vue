<script setup>
// Menu : logo (cercle bordeaux avec une petite sinusoïde rouge) et nom,
// liens (actif souligné en rouge), bouton Contact en relief.
// Téléphone : bouton menu en relief qui déplie la liste des liens.
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { site } from '../content'
import { useContact } from '../composables/useContact'

const route = useRoute()
const { openContact } = useContact()
const open = ref(false)

const links = [
  { to: '/', label: 'Accueil' },
  { to: '/projets', label: 'Projets' },
  { to: '/competences', label: 'Compétences' },
  { to: '/parcours', label: 'Parcours' },
]

const isActive = (to) =>
  to === '/' ? route.path === '/' : route.path === to || route.path.startsWith(to + '/')

watch(() => route.fullPath, () => (open.value = false))

function onKey(e) {
  if (e.key === 'Escape' && open.value) open.value = false
}
onMounted(() => document.addEventListener('keydown', onKey))
onBeforeUnmount(() => document.removeEventListener('keydown', onKey))

function contact() {
  open.value = false
  openContact()
}
</script>

<template>
  <header class="sticky top-0 z-40 border-b-2 border-title bg-page">
    <nav class="container-site flex h-[68px] items-center justify-between gap-3" aria-label="Navigation principale">
      <RouterLink to="/" class="flex min-w-0 items-center gap-2.5 font-display text-[22px] font-bold text-title no-underline sm:text-2xl">
        <svg aria-hidden="true" width="38" height="38" viewBox="0 0 38 38" class="shrink-0">
          <circle cx="19" cy="19" r="19" class="fill-title" />
          <path
            d="M7 19 L9 15.6 L11 13.4 L13 13.1 L15 14.8 L17 17.7 L19 20.9 L21 23.6 L23 24.9 L25 24.6 L27 22.6 L29 19.6 L31 19"
            fill="none"
            class="stroke-primary"
            stroke-width="2.6"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
        <span class="truncate">{{ site.name }}</span>
      </RouterLink>

      <!-- Ordinateur -->
      <ul class="hidden items-center gap-1 md:flex">
        <li v-for="link in links" :key="link.to">
          <RouterLink
            :to="link.to"
            class="block border-b-[3px] px-3 py-1.5 font-bold no-underline transition-colors"
            :class="isActive(link.to) ? 'border-primary text-title' : 'border-transparent text-ink hover:border-trace'"
            :aria-current="isActive(link.to) ? 'page' : undefined"
          >
            {{ link.label }}
          </RouterLink>
        </li>
        <li class="ml-3">
          <button type="button" class="btn btn-primary nav-contact px-4 py-1.5" @click="openContact">Contact</button>
        </li>
      </ul>

      <!-- Téléphone : bouton menu -->
      <button
        type="button"
        class="btn relative h-[46px] w-[46px] p-0 md:hidden"
        :aria-expanded="open ? 'true' : 'false'"
        aria-controls="menu-mobile"
        @click="open = !open"
      >
        <span class="sr-only">{{ open ? 'Fermer le menu' : 'Ouvrir le menu' }}</span>
        <svg aria-hidden="true" width="22" height="18" viewBox="0 0 22 18" class="stroke-title" stroke-width="2.5" stroke-linecap="round">
          <path v-if="!open" d="M2 3 H20 M2 9 H20 M2 15 H14" />
          <path v-else d="M4 2 L18 16 M18 2 L4 16" />
        </svg>
        <span v-if="!open" aria-hidden="true" class="absolute bottom-[10px] right-[9px] h-[6px] w-[6px] rounded-full bg-primary"></span>
      </button>
    </nav>

    <!-- Téléphone : liste dépliée -->
    <div v-show="open" id="menu-mobile" class="border-t-2 border-title bg-page md:hidden">
      <ul class="container-site flex flex-col py-3">
        <li v-for="link in links" :key="link.to">
          <RouterLink
            :to="link.to"
            class="flex items-center gap-3 py-2.5 font-display text-xl font-bold no-underline"
            :class="isActive(link.to) ? 'text-primary' : 'text-title'"
            :aria-current="isActive(link.to) ? 'page' : undefined"
          >
            <span aria-hidden="true" class="h-[11px] w-[11px] rounded-full border-[2.5px] border-title" :class="isActive(link.to) ? 'bg-primary' : 'bg-surface'"></span>
            {{ link.label }}
          </RouterLink>
        </li>
        <li class="mt-2">
          <button type="button" class="btn btn-primary w-full" @click="contact">Contact</button>
        </li>
      </ul>
    </div>
  </header>
</template>

<style scoped>
.nav-contact {
  box-shadow: 3px 3px 0 var(--sh);
}
.nav-contact:hover {
  box-shadow: 1px 1px 0 var(--sh);
  transform: translate(2px, 2px);
}
</style>
