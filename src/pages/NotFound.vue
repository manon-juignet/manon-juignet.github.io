<script setup>
import AppIcon from '../components/AppIcon.vue'
</script>

<template>
  <section class="container-site flex flex-col items-center py-20 text-center md:py-28">
    <!-- Circuit coupé : la piste s'interrompt, un via rouge reste isolé -->
    <svg aria-hidden="true" viewBox="0 0 320 60" class="w-full max-w-[320px] overflow-visible">
      <path d="M0 30 H110 L124 16" fill="none" class="stroke-title" stroke-width="3" stroke-linejoin="round" />
      <path d="M0 30 H110" fill="none" class="flow stroke-primary" stroke-width="3" />
      <path d="M196 44 L210 30 H320" fill="none" class="stroke-title" stroke-width="3" stroke-linejoin="round" />
      <circle cx="110" cy="30" r="6" class="fill-surface stroke-title" stroke-width="2.5" />
      <circle cx="210" cy="30" r="6" class="fill-surface stroke-title" stroke-width="2.5" />
      <circle cx="160" cy="30" r="9" class="fill-primary stroke-title" stroke-width="2.5" />
      <path d="M134 10 L142 18 M186 50 L178 42" class="stroke-primary" stroke-width="2.5" stroke-linecap="round" />
    </svg>
    <p aria-hidden="true" class="mt-4 font-display text-8xl font-bold text-primary">404</p>
    <h1 class="mt-6 font-display text-4xl font-bold">Page introuvable</h1>
    <p class="mt-3 max-w-md text-lg">Cette page n’existe pas ou a changé d’adresse.</p>
    <div class="mt-8 flex flex-wrap justify-center gap-4">
      <RouterLink to="/" class="btn btn-primary"><AppIcon name="arrow-left" /> Retour à l’accueil</RouterLink>
      <RouterLink to="/projets" class="btn">Voir les projets</RouterLink>
    </div>
  </section>
</template>
