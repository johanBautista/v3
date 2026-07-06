<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-border">
    <div class="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-muted-foreground sm:flex-row">
      <p>Thanks for visiting my profile.</p>
      <p>© {{ year }} Johan Bautista</p>
    </div>
  </footer>
</template>
