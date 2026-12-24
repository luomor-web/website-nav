<script lang="ts" setup>
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import AppIcon from '@/components/app-icon.vue'
import { sectionIcon, sectionId } from '@/utils/common'
import type { ILink } from '@/config/websites'

const props = defineProps<{
  menus: {
    title: string
    links?: ILink[]
  }[]
  isActive: boolean
  active: string
}>()
const emit = defineEmits(['update:isActive'])
const closeButton = ref<HTMLButtonElement>()

function close () {
  emit('update:isActive', false)
}

function goToAnchor (id: string) {
  close()
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  window.history.replaceState(null, '', `#${id}`)
}

function handleKeydown (event: KeyboardEvent) {
  if (event.key === 'Escape' && props.isActive) close()
}

watch(() => props.isActive, async (visible) => {
  document.body.style.overflow = visible ? 'hidden' : ''
  if (visible) {
    await nextTick()
    closeButton.value?.focus()
  }
})

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <aside class="hidden lg:block">
    <nav class="no-scrollbar sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pr-3" aria-label="网站分类">
      <p class="mb-3 px-3 text-xs font-semibold text-slate-400">网站目录</p>
      <ul class="space-y-1">
        <li v-for="menu in menus" :key="menu.title">
          <a :href="`#${sectionId(menu.title)}`" class="category-link flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-500 transition-colors hover:bg-blue-50 hover:text-brand dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-blue-300" :aria-current="active === sectionId(menu.title) ? 'true' : 'false'" @click.prevent="goToAnchor(sectionId(menu.title))">
            <AppIcon :name="sectionIcon(menu.title)" class="size-4 shrink-0" />
            <span class="min-w-0 flex-1 truncate">{{ menu.title }}</span>
            <span v-if="menu.links?.length" class="text-[11px] text-slate-400">{{ menu.links.length }}</span>
          </a>
        </li>
      </ul>
      <div class="mx-3 my-5 border-t border-slate-200 dark:border-white/10"></div>
      <a href="https://github.com/luomor-web/website-nav" target="_blank" rel="noopener noreferrer" class="flex items-center gap-2 px-3 text-xs leading-5 text-slate-500 hover:text-brand dark:text-slate-400 dark:hover:text-blue-300">
        <AppIcon name="github" class="size-4 shrink-0" />在 GitHub 上参与完善
      </a>
    </nav>
  </aside>

  <nav class="no-scrollbar sticky top-20 z-20 -mx-5 mb-8 flex gap-2 overflow-x-auto bg-canvas/95 px-5 py-3 backdrop-blur-lg sm:-mx-8 sm:px-8 lg:hidden dark:bg-night/95" aria-label="移动端网站分类">
    <a v-for="menu in menus" :key="menu.title" :href="`#${sectionId(menu.title)}`" class="shrink-0 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300" @click.prevent="goToAnchor(sectionId(menu.title))">
      {{ menu.title }}<span v-if="menu.links?.length" class="ml-1 text-slate-400">{{ menu.links.length }}</span>
    </a>
  </nav>

  <Teleport to="body">
    <div v-if="isActive" class="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm lg:hidden" @click.self="close">
      <section id="mobile-menu" class="h-full w-[min(85vw,340px)] overflow-y-auto bg-white p-5 shadow-2xl dark:bg-night-raised" role="dialog" aria-modal="true" aria-label="网站分类导航">
        <div class="flex items-center justify-between">
          <span class="text-lg font-black">网站目录</span>
          <button ref="closeButton" type="button" class="grid size-10 place-items-center rounded-full bg-slate-100 dark:bg-white/5" aria-label="关闭分类导航" @click="close">
            <AppIcon name="close" class="size-5" />
          </button>
        </div>
        <nav class="mt-6 grid gap-1">
          <a v-for="menu in menus" :key="menu.title" :href="`#${sectionId(menu.title)}`" class="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-600 hover:bg-blue-50 hover:text-brand dark:text-slate-300 dark:hover:bg-white/5" @click.prevent="goToAnchor(sectionId(menu.title))">
            <AppIcon :name="sectionIcon(menu.title)" class="size-4" />
            <span class="flex-1">{{ menu.title }}</span>
            <span v-if="menu.links?.length" class="text-xs text-slate-400">{{ menu.links.length }}</span>
          </a>
        </nav>
      </section>
    </div>
  </Teleport>
</template>
