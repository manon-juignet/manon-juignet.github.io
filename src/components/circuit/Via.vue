<script setup>
// Point de soudure : rond bordé de bordeaux, crème ou rouge (filled).
defineProps({
  filled: { type: Boolean, default: false },
  size: { type: Number, default: 13 },
})
</script>

<template>
  <span
    aria-hidden="true"
    class="inline-block shrink-0 rounded-full border-title align-middle"
    :class="filled ? 'bg-primary' : 'bg-surface'"
    :style="{ width: `${size}px`, height: `${size}px`, borderWidth: '2.5px', borderStyle: 'solid' }"
  ></span>
</template>
