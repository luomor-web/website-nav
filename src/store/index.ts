import { createGlobalState, useLocalStorage } from '@vueuse/core'
import { ref } from 'vue'
import { GithubAccessTokenStorageKey } from '@/config/constants'

/** localStorage 里的access_token */
export const useGithubAccess = createGlobalState(() => {
  return useLocalStorage(GithubAccessTokenStorageKey, '', {
    mergeDefaults: true,
  })
})

/** 反馈提交的弹窗展示状态 */
export const useGlobalFeedbackVisible = createGlobalState(() => {
  return ref(false)
})
