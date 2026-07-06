<script setup lang="ts">
import { ArrowUpRight, Mail } from 'lucide-vue-next'
import GithubIcon from './GithubIcon.vue'
import LinkedinIcon from './LinkedinIcon.vue'
</script>

<template>
  <section id="top" class="mx-auto max-w-5xl px-6 pt-20 pb-16 sm:pt-28 sm:pb-24">
    <div class="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
      <span class="relative flex size-2">
        <span class="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
        <span class="relative inline-flex size-2 rounded-full bg-accent" />
      </span>
      Open to new opportunities
    </div>

    <h1 class="mt-8 text-balance text-5xl font-semibold tracking-tight text-foreground sm:text-7xl">
      Johan Bautista
    </h1>
    <p class="mt-4 text-xl font-medium text-muted-foreground sm:text-2xl">Frontend Engineer</p>
    <p class="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
      Building scalable, accessible and high-performance web applications with React, TypeScript and modern tooling.
    </p>

    <div class="mt-10 flex flex-wrap items-center gap-3">
      <a
        href="https://example.com"
        target="_blank"
        rel="noreferrer"
        class="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
      >
        View Portfolio
        <ArrowUpRight class="size-4" />
      </a>
      <a
        href="https://linkedin.com"
        target="_blank"
        rel="noreferrer"
        class="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
      >
        <LinkedinIcon class="size-4" />
        LinkedIn
      </a>
      <a
        href="mailto:hello@johanbautista.dev"
        class="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
      >
        <Mail class="size-4" />
        Email
      </a>
      <a
        href="https://github.com"
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
        class="inline-flex items-center justify-center rounded-full border border-border bg-background p-2.5 text-foreground transition-colors hover:bg-muted"
      >
        <GithubIcon class="size-4" />
      </a>
    </div>
  </section>
</template>
