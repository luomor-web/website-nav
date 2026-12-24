<script setup lang="ts">
import Logo from './logo.vue'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-slate-200 bg-white dark:border-white/10 dark:bg-night-raised">
    <div class="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-10">
      <div class="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
        <div><Logo /><p class="mt-4 max-w-md text-sm leading-7 text-slate-500 dark:text-slate-400">记录日常工作中用到的网站，让常用入口始终清晰、顺手。</p></div>
        <div>
          <h2 class="text-sm font-bold">继续探索</h2>
          <div class="mt-4 grid gap-3 text-sm text-slate-500 dark:text-slate-400">
            <a href="#directory" class="hover:text-brand dark:hover:text-blue-300">网站目录</a>
            <a href="https://nav-ai.luomor.com" target="_blank" rel="noopener noreferrer" class="hover:text-brand dark:hover:text-blue-300">AI 工具导航</a>
            <a href="#关于本站" class="hover:text-brand dark:hover:text-blue-300">关于本站</a>
          </div>
        </div>
        <div>
          <h2 class="text-sm font-bold">参与建设</h2>
          <div class="mt-4 grid gap-3 text-sm text-slate-500 dark:text-slate-400">
            <a href="https://github.com/luomor-web/website-nav" target="_blank" rel="noopener noreferrer" class="hover:text-brand dark:hover:text-blue-300">GitHub 开源项目</a>
            <a href="https://github.com/luomor-web/website-nav/issues/new?assignees=&labels=new-link&template=new-link.yml&title=%E3%80%90%E6%96%B0%E5%A2%9E%E5%AE%9E%E7%94%A8%E7%BD%91%E7%AB%99%E3%80%91" target="_blank" rel="noopener noreferrer" class="hover:text-brand dark:hover:text-blue-300">推荐实用网站</a>
          </div>
        </div>
      </div>
      <div class="mt-10 flex flex-col gap-2 border-t border-slate-100 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between dark:border-white/10"><p>© 2022–{{ year }} Luomor-Web</p><p>让工具回到工具，让时间留给创造。</p></div>
    </div>
  </footer>
</template>
