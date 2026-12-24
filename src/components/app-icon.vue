<script setup lang="ts">
defineProps<{
  name: string
}>()
</script>

<template>
  <svg fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <use :href="`/assets/icons.svg#icon-${name}`" />
  </svg>
</template>
