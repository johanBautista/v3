<script setup lang="ts">
import { Moon, Sun } from "lucide-vue-next";
import { useTheme } from "@/composables/useTheme";
import { useI18n } from "vue-i18n";

const { theme, toggleTheme } = useTheme();
const { t } = useI18n();
</script>

<template>
  <button
    type="button"
    :aria-label="t('nav.toggleTheme')"
    :title="t('nav.toggleTheme')"
    class="inline-flex size-9 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-muted cursor-pointer"
    @click="toggleTheme"
  >
    <Sun v-if="theme === 'dark'" class="size-4" />
    <Moon v-else class="size-4" />
  </button>
</template>
