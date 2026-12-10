import '@search-plugin/style'
import { h } from 'vue'
import { defineClientConfig } from 'vuepress/client'
import SearchBox from './SearchBox.vue'

const locales = __SEARCH_LOCALES__
const hotKeys = __SEARCH_HOT_KEYS__
const maxSuggestions = __SEARCH_MAX_SUGGESTIONS__

export default defineClientConfig({
  enhance({ app }) {
    app.component('SearchBox', (props) =>
      h(SearchBox, { locales, hotKeys, maxSuggestions, ...props })
    )
  }
})
