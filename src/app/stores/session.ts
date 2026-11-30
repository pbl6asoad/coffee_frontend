import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

// Поля и роли уточним при подключении авторизации и API.
export interface SessionUser {
  id: string
  name: string
}

export const useSessionStore = defineStore('session', () => {
  const user = ref<SessionUser | null>(null)
  const isAuthenticated = computed(() => user.value !== null)

  function setUser(value: SessionUser | null) {
    user.value = value
  }

  function clear() {
    user.value = null
  }

  return { user, isAuthenticated, setUser, clear }
})
