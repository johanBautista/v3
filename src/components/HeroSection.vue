<script setup lang="ts">
import { ArrowUpRight, Mail } from "lucide-vue-next";
import { useI18n } from "vue-i18n";
import GithubIcon from "./GithubIcon.vue";
import LinkedinIcon from "./LinkedinIcon.vue";

const { t } = useI18n();
</script>

<template>
  <section
    id="top"
    class="mx-auto max-w-5xl px-6 pt-20 pb-16 sm:pt-28 sm:pb-24"
  >
    <div
      class="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
    >
      <span class="relative flex size-2">
        <span
          class="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60"
        />
        <span class="relative inline-flex size-2 rounded-full bg-accent" />
      </span>
      {{ t("hero.badge") }}
    </div>

    <h1
      class="mt-8 text-balance text-5xl font-semibold tracking-tight text-foreground sm:text-7xl"
    >
      {{ t("hero.name") }}
    </h1>
    <p class="mt-4 text-xl font-medium text-muted-foreground sm:text-2xl">
      {{ t("hero.role") }}
    </p>
    <p
      class="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground"
    >
      {{ t("hero.description") }}
    </p>

    <div class="mt-10 flex flex-wrap items-center gap-3">
      <a
        class="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        target="_blank"
        rel="noopener noreferrer"
        href="https://drive.google.com/file/d/1B4jeGC1rb8ao0ZeSlzJBF_Y_AM2WcjDu/view?usp=sharing"
      >
        {{ t("hero.viewCV") }}
        <ArrowUpRight class="size-4" />
      </a>
      <a
        href="https://linkedin.com/in/johanbautista"
        target="_blank"
        rel="noreferrer"
        class="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
      >
        <LinkedinIcon class="size-4" />
        {{ t("hero.linkedin") }}
      </a>
      <a
        href="https://github.com/johanbautista"
        target="_blank"
        rel="noreferrer"
        :aria-label="t('hero.githubLabel')"
        class="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
      >
        <GithubIcon class="size-4" />
        {{ t("hero.github") }}
      </a>
      <a
        href="mailto:jsbparra@gmail.com"
        class="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
      >
        <Mail class="size-4" />
        {{ t("hero.email") }}
      </a>
    </div>
  </section>
</template>
