<script lang="ts" setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useDark, useToggle, useWindowScroll } from '@vueuse/core'
import Logo from './logo.vue'
import SideNav from './sidenav.vue'
import NavSection from './nav-section.vue'
import About from './about.vue'
import Footer from './footer.vue'
import Search from '@/components/search/index.vue'
import Feedback from '@/components/feedback/index.vue'
import AppIcon from '@/components/app-icon.vue'
import { AllLinks } from '@/config/websites'
import type { ILink, IMenuItem } from '@/config/websites'
import { sectionId } from '@/utils/common'

const props = defineProps<{
  menus: IMenuItem[]
}>()

const navSections = props.menus.flatMap((item) => item.subMenu)
const sideMenus = [...navSections, { title: '关于本站', links: [] }]
const isSideNavActive = ref(false)
const activeSection = ref(navSections[0] ? sectionId(navSections[0].title) : '')
const searchRef = ref<{ open: (query?: string) => void }>()
const randomSite = ref<ILink>(AllLinks[0])
const { y } = useWindowScroll()
const showBackTop = computed(() => y.value > 700)
const isDark = useDark({
  selector: 'html',
  attribute: 'class',
  valueDark: 'dark',
  valueLight: '',
  storageKey: 'website-nav-theme',
})
const toggleDark = useToggle(isDark)
let observer: IntersectionObserver | undefined

function openSearch (query = '') {
  searchRef.value?.open(query)
}

function randomize () {
  if (AllLinks.length < 2) return
  const currentIndex = AllLinks.indexOf(randomSite.value)
  let index = Math.floor(Math.random() * AllLinks.length)
  if (index === currentIndex) index = (index + 1) % AllLinks.length
  randomSite.value = AllLinks[index]
}

function handleRandomImageError (event: Event) {
  const image = event.target as HTMLImageElement
  if (image.dataset.fallbackApplied) return
  image.dataset.fallbackApplied = 'true'
  image.src = '/default-link.png'
}

function backToTop () {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
    if (visible) activeSection.value = visible.target.id
  }, { rootMargin: '-18% 0px -68% 0px', threshold: 0 })
  document.querySelectorAll('[data-nav-section]').forEach((section) => observer?.observe(section))
})

onUnmounted(() => observer?.disconnect())
</script>

<template>
  <div class="min-h-screen bg-canvas font-sans text-ink antialiased dark:bg-night dark:text-slate-100">
    <a href="#directory" class="fixed left-4 top-4 z-[100] -translate-y-24 rounded-lg bg-ink px-4 py-2 text-sm font-bold text-white transition-transform focus:translate-y-0 dark:bg-sun dark:text-ink">跳到网站目录</a>

    <header class="sticky top-0 z-40 border-b border-slate-200/70 bg-canvas/90 backdrop-blur-xl dark:border-white/10 dark:bg-night/90">
      <div class="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-10">
        <Logo />
        <nav class="hidden items-center gap-8 text-sm font-medium md:flex" aria-label="主导航">
          <a href="#directory" class="transition-colors hover:text-brand dark:hover:text-blue-300">网站目录</a>
          <a href="https://nav-ai.luomor.com" target="_blank" rel="noopener noreferrer" class="transition-colors hover:text-brand dark:hover:text-blue-300">AI 工具导航</a>
          <a href="#关于本站" class="transition-colors hover:text-brand dark:hover:text-blue-300">关于本站</a>
        </nav>
        <div class="flex items-center gap-2">
          <button type="button" class="hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-500 transition-colors hover:border-brand hover:text-brand sm:flex dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-blue-400 dark:hover:text-blue-300" aria-label="快速搜索网站" @click="openSearch()">
            <AppIcon name="search" class="size-4" /><span>快速查找</span><kbd class="rounded border border-slate-200 px-1.5 py-0.5 font-sans text-[10px] dark:border-white/15">⌘ K</kbd>
          </button>
          <button type="button" class="grid size-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:border-brand hover:text-brand dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-blue-300" :aria-label="isDark ? '切换到浅色模式' : '切换到深色模式'" @click="toggleDark()">
            <AppIcon :name="isDark ? 'sun' : 'moon'" class="size-5" />
          </button>
          <button type="button" class="grid size-10 place-items-center rounded-full border border-slate-200 bg-white md:hidden dark:border-white/10 dark:bg-white/5" aria-label="打开分类导航" aria-controls="mobile-menu" :aria-expanded="isSideNavActive" @click="isSideNavActive = true">
            <AppIcon name="menu" class="size-5" />
          </button>
        </div>
      </div>
    </header>

    <main>
      <section class="px-4 pt-4 sm:px-6 lg:px-8" aria-labelledby="hero-title">
        <div class="relative isolate mx-auto max-w-[1536px] overflow-hidden rounded-[28px] bg-brand px-6 py-10 text-white sm:px-10 sm:py-14 lg:px-16 lg:py-16">
          <div class="hero-grid pointer-events-none absolute inset-y-0 right-0 -z-10 w-2/3" aria-hidden="true"></div>
          <div class="pointer-events-none absolute -right-24 -top-24 -z-10 size-80 rounded-full border-[56px] border-white/5" aria-hidden="true"></div>
          <div class="absolute right-10 top-10 -z-10 size-4 rounded-full bg-sun sm:right-16 sm:top-14" aria-hidden="true"></div>

          <div class="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_310px] xl:grid-cols-[minmax(0,1fr)_340px] xl:gap-16">
            <div>
              <div class="flex items-center gap-2 text-sm font-medium text-blue-100"><span class="size-2 rounded-full bg-sun"></span>把日常工作需要的网站，收进一个目录</div>
              <h1 id="hero-title" class="mt-5 text-[2.75rem] font-black leading-[1.12] tracking-[-0.045em] sm:text-6xl xl:text-7xl">好网站，<br>让工作更顺手。</h1>
              <p class="mt-5 max-w-xl text-base leading-8 text-blue-100 sm:text-lg">开发、设计、学习与 AI 工具分类整理。无论换到哪台设备，都能快速找到熟悉的工作入口。</p>

              <button type="button" class="search-shadow mt-8 flex h-16 w-full max-w-2xl items-center gap-3 rounded-2xl bg-white px-5 text-left text-ink dark:bg-night-raised dark:text-white" aria-label="打开站内网站搜索" @click="openSearch()">
                <AppIcon name="search" class="size-5 shrink-0 text-slate-400" />
                <span class="min-w-0 flex-1 truncate text-sm text-slate-400">输入网站名称、用途或网址</span>
                <kbd class="hidden rounded-lg border border-slate-200 px-2 py-1 font-sans text-xs text-slate-400 sm:block dark:border-white/10">⌘ K</kbd>
                <span class="rounded-xl bg-ink px-5 py-2.5 text-sm font-bold text-white dark:bg-brand">找网站</span>
              </button>

              <div class="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-blue-100">
                <span>试试：</span>
                <button v-for="query in ['AI', 'CSS', '设计', '部署']" :key="query" type="button" class="border-b border-white/30 pb-0.5 hover:border-sun hover:text-sun" @click="openSearch(query)">{{ query }}</button>
              </div>
            </div>

            <aside class="rounded-[24px] border border-white/20 bg-white/10 p-6 backdrop-blur-sm" aria-labelledby="random-title">
              <div class="flex items-center justify-between"><h2 id="random-title" class="font-bold">灵感抽签</h2><span class="rounded-full bg-sun px-2.5 py-1 text-[11px] font-bold text-ink">{{ AllLinks.length }} 个可能性</span></div>
              <a :href="randomSite.url" target="_blank" rel="noopener noreferrer" class="group mt-6 block" aria-live="polite">
                <div class="flex items-center gap-4">
                  <span class="grid size-14 shrink-0 place-items-center rounded-2xl bg-white p-2.5"><img :src="randomSite.logo ? `/assets/logos/${randomSite.logo}` : '/default-link.png'" :alt="randomSite.title" class="size-full object-contain" @error="handleRandomImageError"></span>
                  <span class="min-w-0"><strong class="block truncate text-lg">{{ randomSite.title }}</strong><span class="mt-1 flex items-center gap-1 text-xs text-blue-100">打开网站<AppIcon name="arrow-up-right" class="size-3.5" /></span></span>
                </div>
                <p class="mt-5 line-clamp-2 min-h-10 text-sm leading-5 text-blue-100">{{ randomSite.description }}</p>
              </a>
              <button type="button" class="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 py-3 text-sm font-bold transition-colors hover:bg-white hover:text-brand" @click="randomize"><AppIcon name="refresh" class="size-4" />帮我再选一个</button>
            </aside>
          </div>
        </div>
      </section>

      <section id="directory" class="mx-auto max-w-[1440px] scroll-mt-24 px-5 py-14 sm:px-8 sm:py-20 lg:px-10" aria-labelledby="directory-title">
        <div class="max-w-2xl"><h2 id="directory-title" class="text-3xl font-black tracking-tight sm:text-4xl">按用途，找到常用入口</h2><p class="mt-4 text-sm leading-7 text-slate-500 sm:text-base dark:text-slate-400">每个分类先展示 6 个网站。可以展开完整列表，也可以通过搜索直接定位。</p></div>
        <div class="mt-10 lg:grid lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[210px_minmax(0,1fr)]">
          <SideNav v-model:isActive="isSideNavActive" :menus="sideMenus" :active="activeSection" />
          <div class="min-w-0">
            <NavSection v-for="section in navSections" :key="section.title" :section="section" />
            <About />
          </div>
        </div>
      </section>
    </main>

    <Search ref="searchRef" class="hidden" />
    <Feedback />
    <Footer />
    <button v-show="showBackTop" type="button" class="fixed bottom-6 right-6 z-30 grid size-11 place-items-center rounded-full bg-ink text-white shadow-xl transition-colors hover:bg-brand dark:bg-brand" aria-label="返回顶部" @click="backToTop"><AppIcon name="up" class="size-5" /></button>
  </div>
</template>
