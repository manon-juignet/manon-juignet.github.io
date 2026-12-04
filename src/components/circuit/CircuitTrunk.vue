<script setup>
// Le « fil rouge » : une piste verticale qui descend du bas du menu jusqu'à
// la piste du pied de page, avec un courant animé. Monté une fois dans
// App.vue. Décoratif : aria-hidden, sans clic.
import { onMounted, onBeforeUnmount, ref, watch, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import { trunk, measureTrunk } from '../../composables/useTrunk'

const top = ref(0)
const height = ref(0)
const route = useRoute()
let ro = null

function update() {
  measureTrunk()
  const header = document.querySelector('header')
  const footer = document.querySelector('footer')
  if (!header || !footer) return
  const y0 = header.getBoundingClientRect().bottom + window.scrollY
  // la piste du pied de page passe à 20 px sous son bord haut
  const y1 = footer.getBoundingClientRect().top + window.scrollY + 20
  top.value = Math.round(y0)
  height.value = Math.max(0, Math.round(y1 - y0))
}

onMounted(() => {
  update()
  ro = new ResizeObserver(() => update())
  ro.observe(document.body)
  window.addEventListener('resize', update)
})
onBeforeUnmount(() => {
  ro?.disconnect()
  window.removeEventListener('resize', update)
})
watch(
  () => route.fullPath,
  async () => {
    await nextTick()
    update()
    setTimeout(update, 400)
  },
)
</script>

<template>
  <div
    v-show="trunk.on"
    aria-hidden="true"
    class="pointer-events-none absolute z-[1] w-[3px] bg-title"
    :style="{ left: `${trunk.x - 1.5}px`, top: `${top}px`, height: `${height}px` }"
  >
    <div class="flowv absolute inset-0"></div>
  </div>
</template>
