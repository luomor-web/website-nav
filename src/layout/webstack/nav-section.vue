<script lang="ts" setup>
import { computed, ref } from 'vue'
import LazyloadImage from '@/components/lazyload-image/index.vue'
import AppIcon from '@/components/app-icon.vue'
import { sectionIcon, sectionId } from '@/utils/common'
import type { ILink } from '@/config/websites'

const props = defineProps<{
  section: {
    title: string
    links: ILink[]
  }
}>()

const expanded = ref(false)
const visibleLinks = computed(() => expanded.value ? props.section.links : props.section.links.slice(0, 6))

function hostname (url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}
</script>

<template>
  <section :id="sectionId(section.title)" data-nav-section class="mb-14 scroll-mt-32 last:mb-0" :aria-labelledby="`title-${sectionId(section.title)}`">
    <div class="flex items-center gap-3">
      <span class="grid size-11 shrink-0 place-items-center rounded-xl bg-blue-50 text-brand dark:bg-blue-400/10 dark:text-blue-300">
        <AppIcon :name="sectionIcon(section.title)" class="size-5" />
      </span>
      <div class="flex flex-wrap items-baseline gap-x-3">
        <h2 :id="`title-${sectionId(section.title)}`" class="text-xl font-black tracking-tight sm:text-2xl">{{ section.title }}</h2>
        <span class="text-xs text-slate-400">{{ section.links.length }} 个网站</span>
      </div>
    </div>

    <div class="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <article v-for="(link, index) in visibleLinks" :key="`${link.title}-${index}`" class="tool-card overflow-hidden rounded-2xl border border-slate-200/80 bg-white dark:border-white/10 dark:bg-night-raised">
        <a :href="link.url" target="_blank" rel="noopener noreferrer" class="block p-5" :aria-label="`访问 ${link.title}`">
          <div class="flex items-center gap-3">
            <span class="grid size-12 shrink-0 place-items-center rounded-xl border border-slate-100 bg-slate-50 p-2 dark:border-white/10 dark:bg-white/5">
              <LazyloadImage :src="link.logo ? `/assets/logos/${link.logo}` : '/default-link.png'" :alt="link.title" default-src="/default-link.png" class="size-full object-contain" />
            </span>
            <h3 class="min-w-0 flex-1 truncate text-[15px] font-bold">{{ link.title }}</h3>
            <span class="card-arrow grid size-8 shrink-0 place-items-center rounded-full bg-slate-50 text-slate-400 dark:bg-white/5">
              <AppIcon name="arrow-up-right" class="size-4" />
            </span>
          </div>
          <p class="mt-4 line-clamp-2 min-h-10 text-sm leading-5 text-slate-500 dark:text-slate-400">{{ link.description }}</p>
        </a>
        <div class="mx-5 flex min-h-11 items-center justify-between gap-3 border-t border-slate-100 py-3 text-xs dark:border-white/10">
          <span class="truncate text-slate-400">{{ hostname(link.url) }}</span>
          <span class="shrink-0 font-semibold text-brand dark:text-blue-300">访问网站</span>
        </div>
      </article>
    </div>

    <button v-if="section.links.length > 6" type="button" class="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 py-3 text-sm font-semibold text-slate-500 transition-colors hover:border-brand hover:text-brand dark:border-white/15 dark:text-slate-400 dark:hover:border-blue-400 dark:hover:text-blue-300" :aria-expanded="expanded" @click="expanded = !expanded">
      {{ expanded ? '收起网站' : `展开其余 ${section.links.length - 6} 个网站` }}
      <AppIcon name="chevron" class="size-4 transition-transform" :class="{ 'rotate-180': expanded }" />
    </button>
  </section>
</template>
