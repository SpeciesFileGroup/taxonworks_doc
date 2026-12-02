import { defineClientConfig } from 'vuepress/client'
import { SCROLL_RESTORATION_RESTORE_DEFAULT } from 'vue-router/experimental'
import Layout from './layout/Layout.vue'

const MODELS_PATH = '/develop/Data/models.html'
const MODELS_SCROLL_DELAY = 1000

const getSavedScrollEntry = (to) => {
  try {
    const value = sessionStorage[`vue:scroll:${to.path}${to.hash}`]
    return value ? JSON.parse(value) : null
  } catch {
    return null
  }
}

export default defineClientConfig({
  enhance({ router }) {
    if (__VUEPRESS_SSR__) return

    router.afterEach((to, from, failure) => {
      if (failure || to.path === from.path || to.path !== MODELS_PATH) return

      const entry = getSavedScrollEntry(to)

      setTimeout(() => {
        if (router.currentRoute.value.fullPath !== to.fullPath) return
        SCROLL_RESTORATION_RESTORE_DEFAULT(entry, to)
      }, MODELS_SCROLL_DELAY)
    })
  },
  setup() {},
  rootComponents: [],
  layouts: {
    Layout
  }
})
