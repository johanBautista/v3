<script setup lang="ts">
const links = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#projects' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
]
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-md">
    <nav class="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
      <a href="#top" class="flex flex-col leading-tight">
        <span class="text-sm font-semibold tracking-tight text-foreground">Johan Bautista</span>
        <span class="text-xs text-muted-foreground">Frontend Engineer</span>
      </a>
      <ul class="hidden items-center gap-8 sm:flex">
        <li v-for="link in links" :key="link.href">
          <a
            :href="link.href"
            class="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>
      <a
        href="#contact"
        class="rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
      >
        Get in touch
      </a>
    </nav>
  </header>
</template>
