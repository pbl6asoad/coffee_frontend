<script setup lang="ts">
import { UiPageSection } from '@/shared/ui'
</script>

<template>
  <UiPageSection title="Страница не найдена">
    <p>
      Проверьте адрес или вернитесь на
      <RouterLink class="font-semibold text-brand underline" :to="{ name: 'client' }">
        главную
      </RouterLink>.
    </p>
  </UiPageSection>
</template>
