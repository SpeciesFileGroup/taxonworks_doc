<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRouteLocale, useRouter } from 'vuepress/client'
import { isQueryMatched, useSearchIndex } from '@vuepress/plugin-search/client'

const props = defineProps({
  locales: { type: Object, default: () => ({}) },
  hotKeys: { type: Array, default: () => [] },
  maxSuggestions: { type: Number, default: 5 }
})

const router = useRouter()
const routeLocale = useRouteLocale()
const searchIndex = useSearchIndex()

const input = ref(null)
const isActive = ref(false)
const query = ref('')
const focusIndex = ref(0)

const locale = computed(
  () => props.locales[routeLocale.value] ?? props.locales['/'] ?? {}
)

const localeSearchIndex = computed(() =>
  searchIndex.value.filter((item) => item.pathLocale === routeLocale.value)
)

const suggestions = computed(() => {
  const searchStr = query.value.trim().toLowerCase()
  if (!searchStr) return []

  const direct = []
  const byPageTitle = []

  const matchHeader = (page, header) => {
    const suggestion = {
      link: `${page.path}#${header.slug}`,
      title: page.title,
      header: header.title
    }

    if (isQueryMatched(searchStr, [header.title])) {
      direct.push(suggestion)
    } else if (isQueryMatched(searchStr, [page.title, header.title])) {
      byPageTitle.push(suggestion)
    }

    header.children.forEach((child) => matchHeader(page, child))
  }

  for (const page of localeSearchIndex.value) {
    if (isQueryMatched(searchStr, [page.title, ...page.extraFields])) {
      direct.push({ link: page.path, title: page.title })
    }

    page.headers.forEach((header) => matchHeader(page, header))
  }

  return [...direct, ...byPageTitle].slice(0, props.maxSuggestions)
})

const showSuggestions = computed(
  () => isActive.value && suggestions.value.length > 0
)

watch(suggestions, () => {
  focusIndex.value = 0
})

const focusNext = () => {
  if (!showSuggestions.value) return
  focusIndex.value =
    focusIndex.value < suggestions.value.length - 1 ? focusIndex.value + 1 : 0
}

const focusPrev = () => {
  if (!showSuggestions.value) return
  focusIndex.value =
    focusIndex.value > 0 ? focusIndex.value - 1 : suggestions.value.length - 1
}

const goTo = (index) => {
  if (!showSuggestions.value) return

  const suggestion = suggestions.value[index]

  if (suggestion) {
    router.push(suggestion.link).then(() => {
      query.value = ''
      focusIndex.value = 0
    })
  }
}

const isEditable = (el) =>
  el instanceof HTMLElement &&
  (el.isContentEditable || ['INPUT', 'SELECT', 'TEXTAREA'].includes(el.tagName))

const isHotKey = (event) =>
  props.hotKeys.some((hotKey) =>
    typeof hotKey === 'string'
      ? hotKey === event.key
      : hotKey.key === event.key &&
        !!hotKey.ctrl === event.ctrlKey &&
        !!hotKey.shift === event.shiftKey &&
        !!hotKey.alt === event.altKey
  )

const onDocumentKeydown = (event) => {
  if (isEditable(document.activeElement) || !isHotKey(event)) return

  event.preventDefault()
  input.value?.focus()
}

onMounted(() => document.addEventListener('keydown', onDocumentKeydown))
onBeforeUnmount(() =>
  document.removeEventListener('keydown', onDocumentKeydown)
)
</script>

<template>
  <form
    class="search-box"
    role="search"
  >
    <input
      ref="input"
      type="search"
      :placeholder="locale.placeholder"
      autocomplete="off"
      spellcheck="false"
      :value="query"
      @focus="isActive = true"
      @blur="isActive = false"
      @input="query = $event.target.value"
      @keydown.up="focusPrev"
      @keydown.down="focusNext"
      @keydown.enter.prevent="goTo(focusIndex)"
    />
    <ul
      v-if="showSuggestions"
      class="suggestions"
      @mouseleave="focusIndex = -1"
    >
      <li
        v-for="({ link, title, header }, index) in suggestions"
        :key="link"
        class="suggestion"
        :class="{ focus: focusIndex === index }"
        @mouseenter="focusIndex = index"
        @mousedown="goTo(index)"
      >
        <a
          :href="link"
          @click.prevent
        >
          <span class="page-title">{{ title }}</span>
          <span
            v-if="header"
            class="page-header"
            >&gt; {{ header }}</span
          >
        </a>
      </li>
    </ul>
  </form>
</template>
