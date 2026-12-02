import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

interface SessionIdentity {
  id: string
  name?: string
}

export type SessionUser = SessionIdentity & (
  | { role: 'guest' | 'admin' }
  | { role: 'barista'; cafeId: string }
)

type SessionState =
  | { status: 'uninitialized' | 'restoring' | 'anonymous'; user: null }
  | { status: 'authenticated'; user: SessionUser }

export const useSessionStore = defineStore('session', () => {
  const session = ref<SessionState>({ status: 'uninitialized', user: null })
  const status = computed(() => session.value.status)
  const user = computed(() => session.value.user)
  const isAuthenticated = computed(() => status.value === 'authenticated')

  function startRestore() {
    session.value = { status: 'restoring', user: null }
  }

  function setUser(value: SessionUser | null) {
    session.value = value
      ? { status: 'authenticated', user: value }
      : { status: 'anonymous', user: null }
  }

  function clear() {
    setUser(null)
  }

  return { session, status, user, isAuthenticated, startRestore, setUser, clear }
})
