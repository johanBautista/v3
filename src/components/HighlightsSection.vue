<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const highlights = [
  { key: 'loadTimes', metric: '40%' },
  { key: 'components', metric: '60+' },
  { key: 'coverage', metric: '90%' },
  { key: 'handoffs', metric: '100%' },
]
</script>

<template>
  <section class="border-t border-border">
    <div class="mx-auto max-w-5xl px-6 py-16 sm:py-24">
      <h2 class="text-sm font-medium uppercase tracking-widest text-muted-foreground">{{ t('highlights.title') }}</h2>
      <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="item in highlights"
          :key="item.key"
          class="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-accent/40"
        >
          <p class="text-3xl font-semibold tracking-tight text-foreground">{{ item.metric }}</p>
          <p class="mt-3 text-sm font-medium text-foreground">{{ t(`highlights.items.${item.key}.title`) }}</p>
          <p class="mt-2 text-sm leading-relaxed text-muted-foreground">{{ t(`highlights.items.${item.key}.description`) }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
