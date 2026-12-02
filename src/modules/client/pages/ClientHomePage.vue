<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query'
import { getJson } from '@/shared/api/client'
import type { paths } from '@/shared/api/schema'
import { UiButton, UiNotice, UiPageSection } from '@/shared/ui'

type Cafes = paths['/cafes']['get']['responses'][200]['content']['application/json']

const { data, isPending, isError, isFetching, refetch } = useQuery({
  queryKey: ['client', 'cafes'],
  queryFn: ({ signal }) => getJson<Cafes>('/cafes', signal),
})
</script>

<template>
  <UiPageSection title="Клиентский интерфейс">
    <UiNotice v-if="isPending" message="Загружаем кофейни…" />
    <UiNotice v-else-if="isError" tone="error" message="Не удалось загрузить кофейни.">
      <template #actions>
        <UiButton :disabled="isFetching" @click="refetch()">Повторить</UiButton>
      </template>
    </UiNotice>
    <ul v-else-if="data?.length" class="grid gap-3 sm:grid-cols-2" role="list" aria-label="Кофейни">
      <li
        v-for="cafe in data"
        :key="cafe.id"
        class="rounded-xl border border-line bg-surface px-4 py-3 font-medium text-ink"
      >
        {{ cafe.name }}
      </li>
    </ul>
    <UiNotice v-else message="Список кофеен пока пуст." />
  </UiPageSection>
</template>
