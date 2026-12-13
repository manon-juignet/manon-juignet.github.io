<script setup>
// Circuit décoratif autour de la photo de l'accueil (540 × 500 unités,
// centre de la photo en 270, 250). Les pistes pâles s'étendent dans le haut
// de page et finissent chacune sur un via pâle, sans être coupées par le bas
// du haut de page ni par le menu ; les pistes foncées partent du bord
// de la photo et se terminent par des via rouges.
const PALE = [
  { d: 'M120 250 H-60 L-100 290 H-760', flow: { d: 1.4, delay: 0 } },
  { d: 'M164 144 L120 100 V20 L80 -20 H-420', flow: { d: 1.4, delay: -0.4 } },
  { d: 'M345 120 L380 85 H700' },
  { d: 'M164 356 L120 400 V530' },
  { d: 'M400 325 L440 365 H700' },
  { d: 'M126 210 H-20 L-60 170 H-300 L-340 130 H-900', flow: { d: 2.2, delay: 0 } },
  { d: 'M200 118 L170 88 V-40' },
  { d: 'M410 210 H560 L600 170 H760', flow: { d: 1.4, delay: -0.7 } },
  { d: 'M330 388 V460 L370 500 H480', flow: { d: 1.1, delay: 0 } },
  { d: 'M210 388 V500 L170 540 H-200', flow: { d: 1.8, delay: -0.9 } },
  { d: 'M-300 130 V-40' },
  { d: 'M-200 540 V420 L-240 380 H-520' },
]
const PALE_VIAS = [
  [-60, 250], [-20, 210], [-300, 170], [-340, 130], [170, 88], [560, 210], [370, 500], [210, 500],
  [-200, 540], [-240, 380], [120, 100], [80, -20], [380, 85], [120, 400], [440, 365],
  // bouts de pistes
  [-760, 290], [-420, -20], [700, 85], [120, 530], [700, 365], [-900, 130], [170, -40],
  [760, 170], [480, 500], [-300, -40], [-520, 380],
]
</script>

<template>
  <svg viewBox="0 0 540 500" aria-hidden="true" class="hero-circuit absolute inset-0 h-full w-full overflow-visible">
    <g fill="none" class="stroke-trace" stroke-width="2.5" stroke-linejoin="round">
      <path v-for="(p, i) in PALE" :key="'p' + i" :d="p.d" />
    </g>
    <g fill="none" class="stroke-rose" stroke-width="2.5" stroke-linejoin="round">
      <template v-for="(p, i) in PALE" :key="'f' + i">
        <path
          v-if="p.flow"
          class="flow"
          :d="p.d"
          :style="{ animationDuration: `${p.flow.d}s`, animationDelay: `${p.flow.delay}s` }"
        />
      </template>
    </g>
    <g class="fill-page stroke-rose" stroke-width="2.5">
      <circle v-for="([x, y], i) in PALE_VIAS" :key="'v' + i" :cx="x" :cy="y" r="5" />
    </g>
    <!-- pistes foncées depuis le bord de la photo -->
    <g fill="none" class="stroke-title" stroke-width="3" stroke-linejoin="round">
      <path d="M270 106 V40 H460" />
      <path d="M396 175 H480 V95" />
      <path d="M411 290 H515" />
      <path d="M270 394 V470 H110" />
      <path d="M129 290 H50 V150" />
      <path d="M153 168 L110 125 H25" />
    </g>
    <g class="flow stroke-primary" fill="none" stroke-width="3" stroke-linejoin="round">
      <path d="M270 106 V40 H460" />
      <path d="M270 394 V470 H110" />
      <path d="M153 168 L110 125 H25" />
    </g>
    <path d="M411 290 H470" fill="none" class="stroke-primary" stroke-width="3" />
    <g class="fill-surface stroke-title" stroke-width="2.5">
      <circle cx="270" cy="40" r="6" /><circle cx="480" cy="175" r="6" /><circle cx="270" cy="470" r="6" />
      <circle cx="50" cy="290" r="6" /><circle cx="110" cy="125" r="6" />
    </g>
    <!-- condensateur en bout de piste -->
    <g transform="translate(470 290)" fill="none" class="stroke-primary" stroke-width="2.5"><path d="M0 -10 V10 M6 -6 V6" /></g>
    <g class="fill-primary stroke-title" stroke-width="2.5">
      <circle cx="460" cy="40" r="7" /><circle cx="480" cy="95" r="7" /><circle cx="110" cy="470" r="7" />
      <circle cx="50" cy="150" r="7" /><circle cx="25" cy="125" r="7" />
    </g>
  </svg>
</template>
