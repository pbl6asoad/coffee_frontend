import { VueQueryPlugin } from '@tanstack/vue-query'
import { createPinia } from 'pinia'
import { createApp } from 'vue'
import App from './App.vue'
import { createQueryClient } from './queryClient'
import router from './router'
import './styles.css'

export function mountApp(container: string) {
  const app = createApp(App)

  app.use(createPinia())
  app.use(VueQueryPlugin, { queryClient: createQueryClient() })
  app.use(router)
  app.mount(container)
}
