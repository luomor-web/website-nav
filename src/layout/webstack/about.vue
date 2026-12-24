<script setup lang="ts">
import AppIcon from '@/components/app-icon.vue'
</script>

<template>
  <section id="关于本站" data-nav-section class="scroll-mt-32" aria-labelledby="about-title">
    <div class="flex items-center gap-3">
      <span class="grid size-11 place-items-center rounded-xl bg-blue-50 text-brand dark:bg-blue-400/10 dark:text-blue-300"><AppIcon name="message" class="size-5" /></span>
      <h2 id="about-title" class="text-xl font-black tracking-tight sm:text-2xl">关于本站</h2>
    </div>
    <div class="mt-5 rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-white/10 dark:bg-night-raised">
      <p class="max-w-2xl text-sm leading-7 text-slate-500 dark:text-slate-400">这里记录日常工作中真正会用到的网站，方便在不同设备上随时查阅。项目使用 Vue 3、Vite 与 Tailwind CSS 构建，并持续收录新的实用工具。</p>
      <div class="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
        <a href="https://github.com/luomor-web/website-nav/issues/new?assignees=&labels=new-link&template=new-link.yml&title=%E3%80%90%E6%96%B0%E5%A2%9E%E5%AE%9E%E7%94%A8%E7%BD%91%E7%AB%99%E3%80%91" target="_blank" rel="noopener noreferrer" class="flex items-center gap-2 text-brand hover:text-brand-deep dark:text-blue-300">推荐一个网站<AppIcon name="arrow-up-right" class="size-4" /></a>
        <a href="http://webstack.cc/cn/index.html" target="_blank" rel="noopener noreferrer" class="flex items-center gap-2 text-slate-500 hover:text-brand dark:text-slate-400">感谢 Webstack.cc<AppIcon name="arrow-up-right" class="size-4" /></a>
      </div>
    </div>
  </section>
</template>
