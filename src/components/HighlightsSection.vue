<script setup lang="ts">
const highlights = [
  {
    metric: '40%',
    title: 'Faster SPA load times',
    description: 'Optimized bundle splitting, lazy loading and caching across large React apps.',
  },
  {
    metric: '60+',
    title: 'Reusable components shipped',
    description: 'Authored a documented component library adopted across multiple product teams.',
  },
  {
    metric: '90%',
    title: 'Test coverage reached',
    description: 'Increased automated testing with Jest and Cypress to ship with confidence.',
  },
  {
    metric: '100%',
    title: 'Pixel-perfect handoffs',
    description: 'Translated Figma designs into responsive, accessible interfaces down to the pixel.',
  },
]
</script>

<template>
  <section class="border-t border-border">
    <div class="mx-auto max-w-5xl px-6 py-16 sm:py-24">
      <h2 class="text-sm font-medium uppercase tracking-widest text-muted-foreground">Highlights</h2>
      <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="item in highlights"
          :key="item.title"
          class="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-accent/40"
        >
          <p class="text-3xl font-semibold tracking-tight text-foreground">{{ item.metric }}</p>
          <p class="mt-3 text-sm font-medium text-foreground">{{ item.title }}</p>
          <p class="mt-2 text-sm leading-relaxed text-muted-foreground">{{ item.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
