<script setup lang="ts">
import { useI18n } from "vue-i18n";
import ThemeToggle from "./ThemeToggle.vue";
import LanguageToggle from "./LanguageToggle.vue";

const { t } = useI18n();

const links = [
  // { key: "about", href: "#about" },
  { key: "experience", href: "#experience" },
  { key: "stack", href: "#stack" },
  { key: "work", href: "#projects" },
  { key: "contact", href: "#contact" },
];
const textLogo = "</>";
</script>

<template>
  <header
    class="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-md"
  >
    <nav class="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
      <a href="#top" class="flex flex-col leading-tight shrink-0">
        <span
          class="rounded border border-border bg-muted font-bold px-3 py-1.5 text-sm"
        >
          {{ textLogo }}</span
        >
      </a>
      <ul class="hidden items-center gap-8 sm:flex">
        <li v-for="link in links" :key="link.key">
          <a
            :href="link.href"
            class="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            {{ t(`nav.links.${link.key}`) }}
          </a>
        </li>
      </ul>
      <div class="flex items-center gap-2">
        <ThemeToggle />
        <LanguageToggle />
        <!-- <a
          href="#contact"
          class="rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90 shrink-0"
        >
          {{ t("nav.cta") }}
        </a> -->
      </div>
    </nav>
  </header>
</template>
