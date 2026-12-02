<script setup lang="ts">
const sections = [
  { route: 'client', label: 'Клиентам' },
  { route: 'cafe', label: 'Кафе' },
  { route: 'admin', label: 'Админка' },
]
</script>

<template>
  <div class="min-h-screen bg-canvas text-ink">
    <header class="border-b border-line bg-surface">
      <div class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <RouterLink class="text-xl font-bold tracking-tight" :to="{ name: 'client' }">
          Круг
        </RouterLink>
        <nav class="flex flex-wrap gap-x-4 gap-y-2" aria-label="Разделы приложения">
          <RouterLink
            v-for="section in sections"
            :key="section.route"
            class="text-muted hover:text-ink aria-[current=page]:font-semibold aria-[current=page]:text-brand"
            :to="{ name: section.route }"
          >
            {{ section.label }}
          </RouterLink>
        </nav>
      </div>
    </header>
    <main class="mx-auto max-w-5xl px-6 py-8 sm:py-12">
      <RouterView />
    </main>
  </div>
</template>
