<script setup>
import NavBar from './components/NavBar.vue'
import SiteFooter from './components/SiteFooter.vue'
import ContactModal from './components/ContactModal.vue'
import CircuitBackdrop from './components/circuit/CircuitBackdrop.vue'
import { useRoute } from 'vue-router'
import { useReducedMotion } from './composables/useReducedMotion'

const reduced = useReducedMotion()
const route = useRoute()

// Lien d'évitement : un bouton (et non un lien #ancre, qui changerait la
// route en mode hash) qui place le focus clavier sur le contenu principal.
function skipToContent() {
  document.getElementById('contenu')?.focus()
}
</script>

<template>
  <div class="relative flex min-h-screen flex-col">

    <button
      type="button"
      class="btn btn-primary sr-only left-4 top-3 z-50 focus:not-sr-only focus:fixed"
      @click="skipToContent"
    >
      Aller au contenu
    </button>

    <NavBar />

    <main id="contenu" tabindex="-1" class="relative flex-1 overflow-x-clip focus:outline-none">
      <!-- Pistes claires en fond (sauf l'accueil, qui a son propre circuit) -->
      <CircuitBackdrop v-if="route.name && route.name !== 'home'" />
      <div data-page-content class="relative z-[1] pb-8">
        <RouterView v-slot="{ Component, route: r }">
          <!-- Fondu de page : durée explicite, pour qu'il se termine toujours,
               même si transitionend ne se déclenche pas ; aucun fondu avec
               « réduire les animations » -->
          <component :is="Component" v-if="reduced" :key="r.path" />
          <Transition v-else name="fade" mode="out-in" :duration="200">
            <component :is="Component" :key="r.path" />
          </Transition>
        </RouterView>
      </div>
    </main>

    <SiteFooter />
    <ContactModal />
  </div>
</template>
