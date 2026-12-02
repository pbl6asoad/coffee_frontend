<script setup lang="ts">
type NoticeTone = 'neutral' | 'error'

withDefaults(defineProps<{ message: string; tone?: NoticeTone }>(), {
  tone: 'neutral',
})

const toneClasses: Record<NoticeTone, string> = {
  neutral: 'border-line bg-surface text-muted',
  error: 'border-red-200 bg-red-50 text-red-900',
}
</script>

<template>
  <div :class="['space-y-3 rounded-xl border p-4', toneClasses[tone]]">
    <p :role="tone === 'error' ? 'alert' : 'status'">{{ message }}</p>
    <slot name="actions" />
  </div>
</template>
