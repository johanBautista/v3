import { ref, watch } from 'vue'

function getInitialTheme(): 'light' | 'dark' {
  const saved = localStorage.getItem('theme') as 'light' | 'dark' | null
  if (saved === 'light' || saved === 'dark') return saved
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

const theme = ref<'light' | 'dark'>(getInitialTheme())

function applyTheme(val: 'light' | 'dark') {
  document.documentElement.classList.toggle('dark', val === 'dark')
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) {
    meta.setAttribute('content', val === 'dark' ? '#0f0f0f' : '#ffffff')
  }
  localStorage.setItem('theme', val)
}

watch(theme, applyTheme, { immediate: true })

export function useTheme() {
  function toggleTheme() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }

  return { theme, toggleTheme }
}
