<script setup lang="ts">
withDefaults(defineProps<{ type?: 'button' | 'submit' | 'reset' }>(), {
  type: 'button',
})
</script>

<template>
  <button
    :type="type"
    class="inline-flex min-h-10 items-center justify-center rounded-lg bg-brand px-4 py-2
           text-sm font-semibold text-white transition-colors enabled:hover:bg-brand-strong
           disabled:cursor-not-allowed disabled:opacity-50"
  >
    <slot />
  </button>
</template>
