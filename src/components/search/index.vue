<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import type { ILink } from '@/config/websites'
import { AllLinks } from '@/config/websites'
import AppIcon from '@/components/app-icon.vue'
import LazyloadImage from '@/components/lazyload-image/index.vue'

const isShow = ref(false)
const searchValue = ref('')
const inputRef = ref<HTMLInputElement>()
const activeIndex = ref(0)

const searchResults = computed(() => {
  const query = searchValue.value.trim().toLocaleLowerCase('zh-CN')
  if (!query) return []
  return AllLinks.filter((item) => `${item.title} ${item.description} ${item.url}`.toLocaleLowerCase('zh-CN').includes(query))
})

async function handleOpenSearch (query = '') {
  searchValue.value = query
  activeIndex.value = 0
  isShow.value = true
  await nextTick()
  inputRef.value?.focus()
  inputRef.value?.select()
}

function handleClose () {
  isShow.value = false
}

function openResult (link?: ILink) {
  if (!link) return
  const newWindow = window.open(link.url, '_blank', 'noopener,noreferrer')
  if (newWindow) newWindow.opener = null
  handleClose()
}

function handleInputKeydown (event: KeyboardEvent) {
  if (!searchResults.value.length) return
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    activeIndex.value = (activeIndex.value + 1) % searchResults.value.length
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    activeIndex.value = (activeIndex.value - 1 + searchResults.value.length) % searchResults.value.length
  } else if (event.key === 'Enter') {
    event.preventDefault()
    openResult(searchResults.value[activeIndex.value])
  }
}

function handleGlobalKeydown (event: KeyboardEvent) {
  const isTyping = /^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement as HTMLElement)?.tagName)
  const shortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k'
  if ((shortcut || (event.key === '/' && !isTyping)) && !isShow.value) {
    event.preventDefault()
    handleOpenSearch()
  }
  if (event.key === 'Escape' && isShow.value) handleClose()
}

watch(searchValue, () => { activeIndex.value = 0 })
watch(isShow, (visible) => { document.body.style.overflow = visible ? 'hidden' : '' })
onMounted(() => window.addEventListener('keydown', handleGlobalKeydown))
onUnmounted(() => {
  window.removeEventListener('keydown', handleGlobalKeydown)
  document.body.style.overflow = ''
})

defineExpose({ open: handleOpenSearch })
</script>

<template>
  <span class="inline-flex" @click="handleOpenSearch()">
    <slot>
      <button type="button" class="grid size-10 place-items-center rounded-full border border-slate-200 bg-white dark:border-white/10 dark:bg-white/5" aria-label="搜索网站">
        <AppIcon name="search" class="size-5" />
      </button>
    </slot>
  </span>

  <Teleport to="body">
    <Transition name="modal">
      <div v-if="isShow" class="fixed inset-0 z-[60] flex items-start justify-center bg-slate-950/60 px-4 pt-[8vh] backdrop-blur-sm" @click.self="handleClose">
        <section class="modal-panel flex max-h-[80vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-night-raised" role="dialog" aria-modal="true" aria-label="站内搜索">
          <form class="flex items-center gap-3 border-b border-slate-100 px-5 py-4 dark:border-white/10" @submit.prevent="openResult(searchResults[activeIndex])">
            <AppIcon name="search" class="size-5 shrink-0 text-slate-400" />
            <input ref="inputRef" v-model="searchValue" class="h-11 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-slate-400" placeholder="搜索网站名称、用途或网址" aria-label="搜索网站" role="combobox" aria-autocomplete="list" aria-controls="search-results" :aria-activedescendant="searchResults.length ? `search-result-${activeIndex}` : undefined" @keydown="handleInputKeydown">
            <button type="button" class="grid size-8 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-500 hover:text-brand dark:bg-white/5 dark:text-slate-300" aria-label="关闭搜索" @click="handleClose">
              <AppIcon name="close" class="size-4" />
            </button>
          </form>

          <div class="flex items-center justify-between px-5 py-3 text-xs text-slate-400">
            <span>{{ searchValue ? `找到 ${searchResults.length} 个网站` : `共收录 ${AllLinks.length} 个网站` }}</span>
            <span class="hidden sm:inline">支持名称、简介和网址</span>
          </div>

          <div id="search-results" class="min-h-0 flex-1 overflow-y-auto px-3 pb-3" role="listbox" aria-label="搜索结果">
            <div v-if="!searchValue" class="px-2 py-8">
              <p class="text-center text-sm text-slate-500 dark:text-slate-400">从常用关键词开始，或直接输入网址。</p>
              <div class="mt-5 flex flex-wrap justify-center gap-2">
                <button v-for="query in ['AI', 'CSS', '设计', '部署']" :key="query" type="button" class="rounded-full border border-slate-200 px-4 py-2 text-xs text-slate-500 hover:border-brand hover:text-brand dark:border-white/10 dark:text-slate-300" @click="searchValue = query; inputRef?.focus()">{{ query }}</button>
              </div>
            </div>

            <a v-for="(item, index) in searchResults" :id="`search-result-${index}`" :key="`${item.title}-${index}`" :href="item.url" target="_blank" rel="noopener noreferrer" role="option" :aria-selected="activeIndex === index" class="flex items-center gap-4 rounded-xl p-3" :class="activeIndex === index ? 'bg-blue-50 dark:bg-blue-400/10' : ''" @mouseenter="activeIndex = index" @click="handleClose">
              <span class="grid size-11 shrink-0 place-items-center rounded-xl border border-slate-100 bg-slate-50 p-2 dark:border-white/10 dark:bg-white/5">
                <LazyloadImage :src="item.logo ? `/assets/logos/${item.logo}` : '/default-link.png'" :alt="item.title" class="size-full object-contain" />
              </span>
              <span class="min-w-0 flex-1">
                <span class="block truncate text-sm font-bold">{{ item.title }}</span>
                <span class="mt-1 block truncate text-xs text-slate-500 dark:text-slate-400">{{ item.description }}</span>
              </span>
              <AppIcon name="arrow-up-right" class="size-4 shrink-0 text-slate-400" />
            </a>

            <div v-if="searchValue && !searchResults.length" class="px-4 py-12 text-center">
              <AppIcon name="search" class="mx-auto size-7 text-slate-400" />
              <p class="mt-4 font-bold">没有找到匹配的网站</p>
              <p class="mt-2 text-sm text-slate-500 dark:text-slate-400">试试更短的关键词，或检查网址是否完整。</p>
            </div>
          </div>

          <div class="hidden items-center gap-4 border-t border-slate-100 px-5 py-3 text-[11px] text-slate-400 sm:flex dark:border-white/10">
            <span>↑ ↓ 选择</span><span>Enter 打开</span><span>Esc 关闭</span>
            <a href="https://github.com/luomor-web/website-nav/issues/new?assignees=&labels=new-link&template=new-link.yml&title=%E3%80%90%E6%96%B0%E5%A2%9E%E5%AE%9E%E7%94%A8%E7%BD%91%E7%AB%99%E3%80%91" target="_blank" rel="noopener noreferrer" class="ml-auto hover:text-brand">推荐网站</a>
          </div>
        </section>
      </div>
    </Transition>
  </Teleport>
</template>
