import { createI18n } from 'vue-i18n'
import en from '@/locales/en'
import es from '@/locales/es'

const savedLang = localStorage.getItem('lang') || 'en'

const i18n = createI18n({
  legacy: false,
  locale: savedLang,
  fallbackLocale: 'en',
  messages: { en, es },
})

export default i18n
