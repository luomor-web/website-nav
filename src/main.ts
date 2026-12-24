import { ViteSSG } from 'vite-ssg/single-page'
import App from './app.vue'
import './css/tailwind.css'
import './css/index.less'

export const createApp = ViteSSG(App, ({ isClient }) => {
  if (isClient) {
    import('./github-access-init')
  }
})
