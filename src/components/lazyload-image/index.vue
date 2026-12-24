<script lang="ts" setup>
defineProps<{
  src: string
  alt?: string
  defaultSrc?: string
}>()

function handleError (event: Event) {
  const image = event.target as HTMLImageElement
  if (image.dataset.fallbackApplied) return
  image.dataset.fallbackApplied = 'true'
  image.src = '/default-link.png'
}
</script>

<template>
  <img :src="src" :alt="alt || '网站图标'" loading="lazy" decoding="async" @error="handleError">
</template>
