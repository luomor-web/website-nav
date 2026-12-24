<template>
  <a href="/" class="flex items-center gap-3" aria-label="烙馍网实用网址导航首页">
    <span class="grid size-10 place-items-center rounded-xl bg-brand text-white shadow-lg shadow-brand/20">
      <AppIcon name="spark" class="size-6" />
    </span>
    <span>
      <span class="block text-lg font-black tracking-tight text-ink dark:text-white">烙馍网</span>
      <span class="block text-xs text-slate-500 dark:text-slate-400">实用网址导航</span>
    </span>
  </a>
</template>

<script setup lang="ts">
import AppIcon from '@/components/app-icon.vue'
</script>
