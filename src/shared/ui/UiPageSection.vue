<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<template>
  <section class="space-y-4">
    <h1 class="text-2xl font-semibold tracking-tight sm:text-3xl">{{ title }}</h1>
    <div class="space-y-4 leading-relaxed text-muted">
      <slot />
    </div>
  </section>
</template>
