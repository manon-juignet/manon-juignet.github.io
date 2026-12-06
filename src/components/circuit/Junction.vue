<script setup>
// Point de soudure positionné par son centre : (x, y) est un point de la
// ligne médiane d'une piste (bout de piste, coude ou jonction). Le parent
// doit être positionné (relative / absolute). Une piste de 3 px tracée en
// div a sa médiane à top + 1,5 px (horizontale) ou left + 1,5 px (verticale).
defineProps({
  x: { type: [Number, String], required: true }, // px (nombre) ou valeur CSS
  y: { type: [Number, String], required: true },
  filled: { type: Boolean, default: false },
  size: { type: Number, default: 13 },
})
const css = (v) => (typeof v === 'number' ? `${v}px` : v)
</script>

<template>
  <span
    aria-hidden="true"
    class="pointer-events-none absolute z-[2] block rounded-full border-title"
    :class="filled ? 'bg-primary' : 'bg-surface'"
    :style="{
      left: css(x),
      top: css(y),
      width: `${size}px`,
      height: `${size}px`,
      borderWidth: '2.5px',
      borderStyle: 'solid',
      transform: 'translate(-50%, -50%)',
    }"
  ></span>
</template>
