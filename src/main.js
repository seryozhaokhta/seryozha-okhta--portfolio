import { createApp } from 'vue'
import { createI18n } from 'vue-i18n'
import App from './App.vue'
import router from './router'
import './styles/global.css'
import ru from './locales/ru.json'
import en from './locales/en.json'
import lazy from './directives/lazy'

const savedLocale = localStorage.getItem('locale') || 'ru'
const savedTheme = localStorage.getItem('theme') || 'dark'

document.documentElement.lang = savedLocale
document.documentElement.dataset.theme = savedTheme

const i18n = createI18n({
  legacy: false,
  locale: savedLocale,
  fallbackLocale: 'en',
  messages: { ru, en },
})

const app = createApp(App)
app.use(i18n)
app.use(router)
app.directive('lazy', lazy)

app.mount('#app')
