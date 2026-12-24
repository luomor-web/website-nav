<script lang="ts" setup>
import type { FormInstance, FormRules } from 'element-plus'
import { reactive, ref } from 'vue'
import { createWebsite, goAuthorize } from '@/apis/github'
import { useGithubAccess, useGlobalFeedbackVisible } from '@/store'
import AppIcon from '@/components/app-icon.vue'

const isActive = useGlobalFeedbackVisible()
const isSubmitSuccess = ref(false)
const formRef = ref<FormInstance>()
const loadingState = reactive({ submit: false })
const githubAccessToken = useGithubAccess()

const form = ref({
  title: undefined,
  url: undefined,
  desc: undefined,
})

const rules = reactive<FormRules>({
  title: [{ required: true, message: '请输入网站名称', trigger: 'blur' }],
  url: [{ required: true, message: '请输入网站链接', trigger: 'blur' }],
})

const handleToggleFeedback = () => {
  form.value = {
    title: undefined,
    url: undefined,
    desc: undefined,
  }

  formRef.value?.clearValidate()
  isActive.value = !isActive.value
  isSubmitSuccess.value = false
}

const handleSubmit = async () => {
  if (loadingState.submit || isSubmitSuccess.value) return
  const isValid = await formRef.value?.validate()
  if (!isValid) return

  loadingState.submit = true
  // @ts-expect-error form.value already with the data
  const { error } = await createWebsite(form.value)
  if (!error.value) {
    isSubmitSuccess.value = true
    setTimeout(() => { isActive.value = false }, 1000)
  }
  loadingState.submit = false
}
</script>

<template>
  <div>
    <button type="button" class="fixed bottom-20 right-6 z-30 grid size-12 place-items-center rounded-full bg-sun text-ink shadow-xl transition-colors hover:bg-yellow-300" title="添加链接" aria-label="推荐一个网站" :aria-expanded="isActive" @click="handleToggleFeedback">
      <AppIcon name="plus" class="size-5 transition-transform" :class="{ 'rotate-45': isActive }" />
    </button>

    <Teleport to="body">
      <Transition name="pop">
        <div v-if="isActive" class="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/50 px-4 backdrop-blur-sm" @click.self="handleToggleFeedback" @keydown.esc="handleToggleFeedback">
          <section class="feedback-panel max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl dark:bg-night-raised" role="dialog" aria-modal="true" aria-labelledby="feedback-title">
            <div class="mb-6 flex items-center justify-between">
              <div><h2 id="feedback-title" class="text-xl font-black">推荐一个网站</h2><p class="mt-1 text-xs text-slate-400">登录 GitHub 后提交，由项目维护者审核收录。</p></div>
              <button type="button" class="grid size-9 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-500 dark:bg-white/5 dark:text-slate-300" aria-label="关闭推荐表单" @click="handleToggleFeedback"><AppIcon name="close" class="size-4" /></button>
            </div>
            <el-form ref="formRef" :model="form" label-position="top" :rules="rules">
              <el-form-item label="网站标题" prop="title"><el-input v-model="form.title" placeholder="例如：Vue.js" /></el-form-item>
              <el-form-item label="网站链接" prop="url"><el-input v-model="form.url" placeholder="https://example.com" /></el-form-item>
              <el-form-item label="网站简介"><el-input v-model="form.desc" :autosize="{ minRows: 3, maxRows: 5 }" type="textarea" placeholder="一句话说明这个网站能做什么" /></el-form-item>
              <el-button v-if="!githubAccessToken" class="feedback-modal__authorize" color="#17233b" @click="goAuthorize"><AppIcon name="github" class="mr-2 size-4" />使用 GitHub 登录</el-button>
              <el-button v-else class="feedback-modal__submit" :type="isSubmitSuccess ? 'success' : 'primary'" :loading="loadingState.submit" @click="handleSubmit">{{ isSubmitSuccess ? '提交成功' : '提交推荐' }}</el-button>
            </el-form>
          </section>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
