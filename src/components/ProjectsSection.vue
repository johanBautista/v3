<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import GithubIcon from './GithubIcon.vue'

const projects = [
  {
    name: 'Insight Analytics',
    description: 'Real-time analytics dashboard with customizable widgets and sub-second data updates.',
    image: '/projects/project-analytics.png',
    tech: ['React', 'TypeScript', 'D3', 'Node.js'],
    repo: 'https://github.com',
    demo: 'https://example.com',
  },
  {
    name: 'Nova Storefront',
    description: 'Headless e-commerce storefront with a blazing-fast checkout and CMS-driven content.',
    image: '/projects/project-ecommerce.png',
    tech: ['Next.js', 'Tailwind', 'GraphQL'],
    repo: 'https://github.com',
    demo: 'https://example.com',
  },
  {
    name: 'Atlas Design System',
    description: 'A documented, accessible component library powering products across multiple teams.',
    image: '/projects/project-designsystem.png',
    tech: ['React', 'Storybook', 'Jest'],
    repo: 'https://github.com',
    demo: 'https://example.com',
  },
]
</script>

<template>
  <section id="projects" class="border-t border-border">
    <div class="mx-auto max-w-5xl px-6 py-16 sm:py-24">
      <h2 class="text-sm font-medium uppercase tracking-widest text-muted-foreground">Featured Projects</h2>
      <div class="mt-8 grid gap-6 md:grid-cols-3">
        <article
          v-for="project in projects"
          :key="project.name"
          class="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-accent/40"
        >
          <div class="aspect-[4/3] overflow-hidden border-b border-border bg-muted">
            <img
              :src="project.image || '/placeholder.svg'"
              :alt="`${project.name} interface preview`"
              class="size-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div class="flex flex-1 flex-col p-5">
            <h3 class="text-base font-semibold text-foreground">{{ project.name }}</h3>
            <p class="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{{ project.description }}</p>
            <div class="mt-4 flex flex-wrap gap-1.5">
              <span
                v-for="tech in project.tech"
                :key="tech"
                class="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground"
              >
                {{ tech }}
              </span>
            </div>
            <div class="mt-5 flex items-center gap-2">
              <a
                :href="project.demo"
                target="_blank"
                rel="noreferrer"
                class="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Live Demo
                <ArrowUpRight class="size-3.5" />
              </a>
              <a
                :href="project.repo"
                target="_blank"
                rel="noreferrer"
                class="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted"
              >
                <GithubIcon class="size-3.5" />
                Repository
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
