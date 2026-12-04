<script setup>
import { computed, ref, watch } from 'vue'
import { site } from '../content'
import { isPlaceholder, asset } from '../utils/typo'
import { useContact } from '../composables/useContact'
import AppIcon from './AppIcon.vue'
import Via from './circuit/Via.vue'

const { isOpen, closeContact } = useContact()
const dialog = ref(null)
const copied = ref(false)

watch(isOpen, (open) => {
  const d = dialog.value
  if (!d) return
  if (open && !d.open) {
    copied.value = false
    d.showModal()
  } else if (!open && d.open) {
    d.close()
  }
})

// Clic sur le fond assombri (en dehors de la boîte) : on ferme
function onDialogClick(event) {
  if (event.target === dialog.value) closeContact()
}

const emailReady = computed(() => site.email && !isPlaceholder(site.email))

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(site.email)
    copied.value = true
  } catch {
    copied.value = false
  }
}

const links = computed(() => [
  { key: 'linkedin', label: 'LinkedIn', icon: 'linkedin', url: site.linkedin },
  { key: 'github', label: 'GitHub', icon: 'code', url: site.github },
].filter((l) => l.url && !isPlaceholder(l.url)))
</script>

<template>
  <dialog
    ref="dialog"
    class="contact-dialog card card-pro w-[min(92vw,30rem)] p-0 text-ink backdrop:bg-ink/50"
    aria-labelledby="contact-title"
    @close="closeContact"
    @click="onDialogClick"
  >
    <div class="relative overflow-hidden p-6 sm:p-8">

      <div class="relative flex items-start justify-between gap-4">
        <div>
          <p class="eyebrow">Contact</p>
          <h2 id="contact-title" class="mt-1 font-display text-3xl font-bold">Écrivez-moi</h2>
        </div>
        <button
          type="button"
          class="btn h-10 w-10 shrink-0 p-0"
          aria-label="Fermer la fenêtre Contact"
          @click="closeContact"
        >
          <AppIcon name="close" />
        </button>
      </div>

      <ul class="relative mt-6 space-y-3">
        <li class="flex flex-wrap items-center gap-3 rounded-lg border-2 border-title bg-page p-4">
          <Via filled />
          <div class="min-w-0 flex-1">
            <p class="font-mono text-xs font-bold uppercase tracking-wide text-pro-ink">E-mail</p>
            <a v-if="emailReady" :href="`mailto:${site.email}`" class="break-all font-bold">{{ site.email }}</a>
            <p v-else class="font-bold text-muted">{{ site.email || '[E-mail à ajouter]' }}</p>
          </div>
          <button v-if="emailReady" type="button" class="btn px-3 py-1.5 text-sm" @click="copyEmail">
            <AppIcon :name="copied ? 'check' : 'copy'" />
            {{ copied ? 'Copié' : 'Copier' }}
          </button>
        </li>

        <li v-for="l in links" :key="l.key" class="flex items-center gap-3 rounded-lg border-2 border-title bg-page p-4">
          <Via />
          <div class="min-w-0 flex-1">
            <p class="font-mono text-xs font-bold uppercase tracking-wide text-pro-ink">{{ l.label }}</p>
            <a :href="l.url" target="_blank" rel="noopener" class="inline-flex items-center gap-1 font-bold">
              Voir le profil {{ l.label }}
              <AppIcon name="external" />
              <span class="sr-only">(nouvel onglet)</span>
            </a>
          </div>
        </li>
        <li v-if="site.cv" class="flex items-center gap-3 rounded-lg border-2 border-title bg-page p-4">
          <Via filled />
          <div class="min-w-0 flex-1">
            <p class="font-mono text-xs font-bold uppercase tracking-wide text-pro-ink">CV (PDF<template v-if="site.cvSize">, {{ site.cvSize }}</template>)</p>
            <a :href="asset(site.cv)" target="_blank" rel="noopener" class="inline-flex items-center gap-1 font-bold">
              Ouvrir mon CV
              <AppIcon name="external" />
              <span class="sr-only">(PDF<template v-if="site.cvSize">, {{ site.cvSize }}</template>, nouvel onglet)</span>
            </a>
          </div>
        </li>
      </ul>

      <p class="sr-only" aria-live="polite">{{ copied ? 'Adresse e-mail copiée' : '' }}</p>
    </div>
  </dialog>
</template>

<style scoped>
.contact-dialog[open] {
  animation: pop 0.22s ease-out;
}
@keyframes pop {
  from {
    opacity: 0;
    transform: translateY(12px) scale(0.98);
  }
}
</style>
