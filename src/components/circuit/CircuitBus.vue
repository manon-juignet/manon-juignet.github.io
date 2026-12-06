<script setup>
// Rail d'une grille de cartes, autonome et relié au titre de section :
// une piste verticale part du début de la piste du titre (SectionTitle,
// data-title-piste), dans la marge à gauche du contenu, puis
// - plusieurs colonnes : un rail horizontal à 30 px au-dessus de la grille,
//   qui descend vers le centre de chaque carte de la première rangée
//   (via rouge / crème en alternance) ;
// - une colonne (téléphone) : le rail vertical longe les cartes, avec un
//   court branchement et un via vers chaque carte.
// Les positions sont mesurées sur la grille réelle (slot).
import { onMounted, onBeforeUnmount, ref } from 'vue'
import Via from './Via.vue'

const X = -12 // abscisse du rail vertical (dans la marge, à gauche des cartes)
const root = ref(null)
const cols = ref([]) // centres x des cartes de la 1re rangée
const rows = ref([]) // 1 colonne : y d'accroche de chaque carte
const single = ref(false)
const titleY = ref(null) // y de la piste du titre au-dessus (négatif), ou null
let ro = null

function findTitlePiste(el) {
  for (let sib = el.previousElementSibling; sib; sib = sib.previousElementSibling) {
    const piste = sib.matches('[data-title-piste]') ? sib : sib.querySelector('[data-title-piste]')
    if (piste) return piste
  }
  return null
}

function measure() {
  const wrap = root.value
  const grid = wrap?.querySelector(':scope > .bus-slot > *')
  if (!grid) return
  const base = wrap.getBoundingClientRect()
  const items = [...grid.children].map((el) => el.getBoundingClientRect())
  if (!items.length) return
  const firstTop = Math.min(...items.map((r) => r.top))
  const first = items.filter((r) => Math.abs(r.top - firstTop) < 4)
  single.value = first.length === 1
  cols.value = first.map((r) => Math.round(r.left + r.width / 2 - base.left))
  rows.value = items.map((r) => Math.round(r.top - base.top + 34))
  const piste = findTitlePiste(wrap)
  if (piste) {
    const p = piste.getBoundingClientRect()
    titleY.value = Math.round(p.top + p.height / 2 - base.top)
  } else {
    titleY.value = null
  }
}

onMounted(() => {
  measure()
  ro = new ResizeObserver(() => measure())
  ro.observe(root.value)
  window.addEventListener('resize', measure)
})
onBeforeUnmount(() => {
  ro?.disconnect()
  window.removeEventListener('resize', measure)
})
</script>

<template>
  <div ref="root" class="relative pt-[30px]">
    <div aria-hidden="true" class="pointer-events-none">
      <!-- Raccord au titre : court retour vers la piste du titre, puis descente -->
      <template v-if="titleY !== null">
        <div class="absolute h-[3px] -translate-y-1/2 bg-title" :style="{ top: `${titleY}px`, left: `${X - 1.5}px`, width: `${-X + 1.5}px` }"></div>
        <div
          class="absolute w-[3px] bg-title"
          :style="{
            left: `${X - 1.5}px`,
            top: `${titleY - 1.5}px`,
            height: `${(single ? rows[rows.length - 1] : 0) - titleY + 1.5}px`,
          }"
        ></div>
      </template>

      <template v-if="!single && cols.length">
        <!-- rail horizontal, depuis le rail vertical jusqu'à la dernière carte -->
        <div
          class="absolute top-0 h-[3px] -translate-y-1/2 bg-title"
          :style="{ left: `${(titleY !== null ? X : cols[0]) - 1.5}px`, width: `${cols[cols.length - 1] - (titleY !== null ? X : cols[0]) + 3}px` }"
        ></div>
        <!-- descentes vers chaque carte -->
        <template v-for="(x, i) in cols" :key="i">
          <div class="absolute top-0 h-[30px] w-[3px] bg-title" :style="{ left: `${x - 1.5}px` }"></div>
          <span class="absolute z-[2] -translate-x-1/2 -translate-y-1/2" :style="{ left: `${x}px`, top: '30px' }">
            <Via :filled="i % 2 === 0" />
          </span>
        </template>
      </template>
      <template v-else-if="single && titleY !== null">
        <template v-for="(y, i) in rows" :key="i">
          <div class="absolute h-[3px] -translate-y-1/2 bg-title" :style="{ top: `${y}px`, left: `${X}px`, width: `${-X}px` }"></div>
          <span class="absolute -translate-x-1/2 -translate-y-1/2" :style="{ top: `${y}px`, left: `${X}px` }"><Via :filled="i % 2 === 0" /></span>
        </template>
      </template>
    </div>
    <div class="bus-slot relative">
      <slot />
    </div>
  </div>
</template>
