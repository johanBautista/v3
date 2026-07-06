<script setup lang="ts">
import { useI18n } from "vue-i18n";

const { t } = useI18n();

const groups = [
  {
    key: "frontend",
    items: [
      "Vue",
      "TypeScript",
      "JavaScript",
      "React",
      "Tailwind CSS",
      "Nuxt.js",
    ],
  },
  { key: "backend", items: ["Node.js", "Express", "GraphQL", "PostgreSQL"] },
  {
    key: "testing",
    items: ["Jest", "Cypress", "Testing Library", "Playwright"],
  },
  {
    key: "tools",
    items: ["Git", "Docker", "Figma", "Jira", "ESLint", "Prettier"],
  },
];
</script>

<template>
  <section id="stack" class="border-t border-border">
    <div
      class="mx-auto grid max-w-5xl gap-8 px-6 py-16 sm:grid-cols-[200px_1fr] sm:py-24"
    >
      <h2
        class="text-sm font-medium uppercase tracking-widest text-muted-foreground"
      >
        {{ t("techStack.title") }}
      </h2>
      <div class="grid gap-8 sm:grid-cols-2">
        <div v-for="group in groups" :key="group.key">
          <h3 class="text-sm font-medium text-foreground">
            {{ t(`techStack.groups.${group.key}`) }}
          </h3>
          <div class="mt-3 flex flex-wrap gap-2">
            <span
              v-for="item in group.items"
              :key="item"
              class="rounded-lg border border-border bg-muted px-3 py-1.5 text-sm text-muted-foreground"
            >
              {{ item }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
