import { createApp } from 'vue'
import { watch } from 'vue'
import App from './App.vue'
import i18n from './i18n'
import './assets/globals.css'

watch(i18n.global.locale, (val) => {
  document.documentElement.lang = val
  localStorage.setItem('lang', val)
}, { immediate: true })

createApp(App).use(i18n).mount('#app')
