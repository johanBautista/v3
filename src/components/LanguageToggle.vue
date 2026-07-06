<script setup lang="ts">
import { useI18n } from "vue-i18n";
import i18n from "@/i18n";

const { t } = useI18n();

const codes = ["en", "es"] as const;

const locale = i18n.global.locale;

function setLang(code: "en" | "es") {
  locale.value = code;
}
</script>

<template>
  <div
    role="group"
    :aria-label="t('nav.toggleLang')"
    class="inline-flex items-center rounded-full border border-border bg-background p-0.5 text-xs font-medium"
  >
    <button
      v-for="code in codes"
      :key="code"
      type="button"
      :aria-pressed="locale === code"
      class="rounded-full px-2.5 py-1 uppercase transition-colors cursor-pointer"
      :class="
        locale === code
          ? 'bg-primary text-primary-foreground'
          : 'text-muted-foreground hover:text-foreground'
      "
      @click="setLang(code)"
    >
      {{ code }}
    </button>
  </div>
</template>
