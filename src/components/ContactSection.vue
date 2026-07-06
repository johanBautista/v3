<script setup lang="ts">
import { ArrowUpRight } from "lucide-vue-next";
import { useI18n } from "vue-i18n";

const { t } = useI18n();

const channels = [
  {
    key: "linkedin",
    value: "/in/johanbautista",
    href: "https://linkedin.com/in/johanbautista",
  },
  {
    key: "email",
    value: "jsbparra@gmail.com",
    href: "mailto:jsbparra@gmail.com",
  },
];
</script>

<template>
  <section id="contact" class="border-t border-border">
    <div
      class="mx-auto grid max-w-5xl gap-8 px-6 py-16 sm:grid-cols-[200px_1fr] sm:py-24"
    >
      <h2
        class="text-sm font-medium uppercase tracking-widest text-muted-foreground"
      >
        {{ t("contact.title") }}
      </h2>
      <div>
        <p
          class="text-balance text-2xl font-medium leading-snug text-foreground sm:text-3xl"
        >
          {{ t("contact.description") }}
        </p>
        <div class="mt-8 divide-y divide-border border-y border-border">
          <a
            v-for="channel in channels"
            :key="channel.key"
            :href="channel.href"
            target="_blank"
            rel="noreferrer"
            class="group flex items-center justify-between py-4 transition-colors hover:text-accent"
          >
            <span
              class="text-sm text-muted-foreground group-hover:text-accent"
              >{{ t(`contact.${channel.key}`) }}</span
            >
            <span
              class="flex items-center gap-1.5 text-sm font-medium text-foreground group-hover:text-accent"
            >
              {{ channel.value }}
              <ArrowUpRight class="size-4" />
            </span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
