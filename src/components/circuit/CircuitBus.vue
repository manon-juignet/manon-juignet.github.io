<script setup>
// Rail au-dessus d'une grille de cartes : part du fil rouge (via rouge à la
// jonction), court à 30 px au-dessus de la grille et descend vers le centre
// de chaque carte de la première rangée (via rouge / crème en alternance).
// Une seule colonne (téléphone) : chaque carte est branchée directement sur
// le fil rouge par une piste horizontale.
// Les positions sont mesurées sur la grille réelle (slot).
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { trunk } from '../../composables/useTrunk'
import Via from './Via.vue'

const root = ref(null)
const cols = ref([]) // centres x des cartes de la 1re rangée
const rows = ref([]) // 1 colonne : y d'accroche de chaque carte
const single = ref(false)
let ro = null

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
      <template v-if="!single && cols.length">
        <!-- rail horizontal depuis le fil rouge -->
        <div
          class="absolute top-0 h-[3px] -translate-y-1/2 bg-title"
          :class="trunk.on ? '' : 'hidden'"
          :style="{ left: 'calc(-1 * var(--gap))', width: `calc(var(--gap) + ${cols[cols.length - 1]}px)` }"
        ></div>
        <div
          v-if="!trunk.on"
          class="absolute top-0 h-[3px] -translate-y-1/2 bg-title"
          :style="{ left: `${cols[0]}px`, width: `${cols[cols.length - 1] - cols[0]}px` }"
        ></div>
        <span class="trunk-branch absolute top-0 -translate-y-1/2" style="left: calc(-1 * var(--gap) - 6.5px)"><Via filled /></span>
        <!-- descentes vers chaque carte -->
        <template v-for="(x, i) in cols" :key="i">
          <div class="absolute top-0 h-[30px] w-[3px] bg-title" :style="{ left: `${x - 1.5}px` }"></div>
          <span class="absolute z-[2] -translate-x-1/2 -translate-y-1/2" :style="{ left: `${x}px`, top: '30px' }">
            <Via :filled="i % 2 === 0" />
          </span>
        </template>
      </template>
      <template v-else-if="single && trunk.on">
        <template v-for="(y, i) in rows" :key="i">
          <div class="absolute h-[3px] -translate-y-1/2 bg-title" :style="{ top: `${y}px`, left: 'calc(-1 * var(--gap))', width: 'var(--gap)' }"></div>
          <span class="absolute -translate-y-1/2" :style="{ top: `${y}px`, left: 'calc(-1 * var(--gap) - 6.5px)' }"><Via filled /></span>
        </template>
      </template>
    </div>
    <div class="bus-slot relative">
      <slot />
    </div>
  </div>
</template>
