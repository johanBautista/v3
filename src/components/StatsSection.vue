<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const stats = [
  { key: 'totalContributions', value: '2,480' },
  { key: 'publicRepositories', value: '48' },
  { key: 'starsEarned', value: '1.2k' },
  { key: 'currentStreak', value: '36 days' },
]

const languages = [
  { name: 'TypeScript', pct: 46, color: 'oklch(0.55 0.22 264)' },
  { name: 'JavaScript', pct: 24, color: 'oklch(0.45 0 0)' },
  { name: 'CSS', pct: 16, color: 'oklch(0.6 0 0)' },
  { name: 'HTML', pct: 9, color: 'oklch(0.7 0 0)' },
  { name: 'Other', pct: 5, color: 'oklch(0.8 0 0)' },
]
</script>

<template>
  <section class="border-t border-border">
    <div class="mx-auto max-w-5xl px-6 py-16 sm:py-24">
      <h2 class="text-sm font-medium uppercase tracking-widest text-muted-foreground">{{ t('stats.title') }}</h2>
      <div class="mt-8 grid gap-6 lg:grid-cols-2">
        <div class="grid grid-cols-2 gap-4">
          <div
            v-for="stat in stats"
            :key="stat.key"
            class="rounded-2xl border border-border bg-card p-6"
          >
            <p class="text-3xl font-semibold tracking-tight text-foreground">{{ stat.value }}</p>
            <p class="mt-2 text-sm text-muted-foreground">{{ t(`stats.${stat.key}`) }}</p>
          </div>
        </div>

        <div class="rounded-2xl border border-border bg-card p-6">
          <p class="text-sm font-medium text-foreground">{{ t('stats.mostUsedLanguages') }}</p>
          <div class="mt-5 flex h-2.5 w-full overflow-hidden rounded-full">
            <div
              v-for="lang in languages"
              :key="lang.name"
              :style="{ width: lang.pct + '%', backgroundColor: lang.color }"
            />
          </div>
          <ul class="mt-5 grid grid-cols-2 gap-3">
            <li
              v-for="lang in languages"
              :key="lang.name"
              class="flex items-center gap-2 text-sm text-muted-foreground"
            >
              <span class="size-2.5 rounded-full" :style="{ backgroundColor: lang.color }" />
              {{ lang.name }}
              <span class="ml-auto text-foreground">{{ lang.pct }}%</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
