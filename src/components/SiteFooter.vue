<script setup lang="ts">
import { useI18n } from "vue-i18n";

const { t } = useI18n();
const year = new Date().getFullYear();
</script>

<template>
  <footer class="border-t border-border">
    <div
      class="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-muted-foreground sm:flex-row"
    >
      <p>{{ t("footer.thanks") }} ❤️</p>
      <p>{{ t("footer.copyright", { year }) }}</p>
    </div>
  </footer>
</template>
