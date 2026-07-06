<script setup lang="ts">
const points = [
  '6+ years crafting production web applications',
  'Specialized in React, TypeScript & design systems',
  'Experience across fintech, e-commerce & SaaS',
  'Passionate about accessibility and performance',
  'Currently open to senior frontend roles',
]
</script>

<template>
  <section id="about" class="border-t border-border">
    <div class="mx-auto grid max-w-5xl gap-8 px-6 py-16 sm:grid-cols-[200px_1fr] sm:py-24">
      <h2 class="text-sm font-medium uppercase tracking-widest text-muted-foreground">About</h2>
      <div>
        <p class="text-balance text-2xl font-medium leading-snug text-foreground sm:text-3xl">
          I build interfaces that feel effortless — fast, accessible, and pixel-perfect from prototype to production.
        </p>
        <ul class="mt-8 grid gap-3 sm:grid-cols-2">
          <li
            v-for="point in points"
            :key="point"
            class="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"
          >
            <span class="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
            {{ point }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
