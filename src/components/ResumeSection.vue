<script setup lang="ts">
import { ref, computed } from "vue";
import { Briefcase, GraduationCap } from "lucide-vue-next";
import { useI18n } from "vue-i18n";

type Tab = "experience" | "education";

interface ResumeEntry {
  org: string;
  period: string;
  role?: string;
  institution?: string;
  points: string[];
  tech?: string[];
}

const { t, tm } = useI18n();

const activeTab = ref<Tab>("experience");

const entries = computed(
  () => tm(`resume.${activeTab.value}`) as unknown as ResumeEntry[],
);

const tabs: { key: Tab; icon: typeof Briefcase }[] = [
  { key: "experience", icon: Briefcase },
  { key: "education", icon: GraduationCap },
];

function setTab(tab: Tab) {
  activeTab.value = tab;
}
</script>

<template>
  <section id="experience" class="border-t border-border">
    <div class="mx-auto max-w-5xl px-6 py-16 sm:py-24">
      <div
        class="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between"
      >
        <h2
          class="text-sm font-medium uppercase tracking-widest text-muted-foreground"
        >
          {{ t("resume.title") }}
        </h2>
        <div
          role="tablist"
          :aria-label="t('resume.title')"
          class="inline-flex items-center gap-1 rounded-full border border-border bg-muted p-1"
        >
          <button
            v-for="tab in tabs"
            :key="tab.key"
            role="tab"
            :aria-selected="activeTab === tab.key"
            class="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors"
            :class="
              activeTab === tab.key
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            "
            @click="setTab(tab.key)"
          >
            <component :is="tab.icon" class="size-3.5" aria-hidden="true" />
            {{ t(`resume.tabs.${tab.key}`) }}
          </button>
        </div>
      </div>
      <ol class="mt-12 space-y-8">
        <li
          v-for="(entry, i) in entries"
          :key="`${entry.org}-${i}`"
          class="relative grid grid-cols-[auto_1fr] gap-x-5 sm:gap-x-8"
        >
          <div class="relative flex flex-col items-center">
            <span
              class="mt-2 size-3 shrink-0 rounded-full border-2 border-accent bg-background"
            />
            <span
              v-if="i < entries.length - 1"
              class="mt-1 w-px flex-1 bg-border"
              aria-hidden="true"
            />
          </div>
          <div
            class="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-accent/40"
          >
            <div
              class="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between"
            >
              <h3
                class="text-lg font-semibold tracking-tight text-foreground text-balance"
              >
                {{ entry.org }}
              </h3>
              <span
                class="shrink-0 text-xs font-medium uppercase tracking-wider text-muted-foreground sm:ml-4"
              >
                {{ entry.period }}
              </span>
            </div>
            <p class="mt-0.5 text-sm font-medium text-accent">
              {{ "role" in entry ? entry.role : entry.institution }}
            </p>
            <ul class="mt-4 space-y-2.5">
              <li
                v-for="(point, pi) in entry.points"
                :key="pi"
                class="relative pl-4 text-sm leading-relaxed text-muted-foreground before:absolute before:left-0 before:top-2.5 before:size-1 before:rounded-full before:bg-muted-foreground/50"
              >
                {{ point }}
              </li>
            </ul>
            <div
              v-if="
                'tech' in entry &&
                Array.isArray(entry.tech) &&
                entry.tech.length > 0
              "
              class="mt-5 border-t border-border pt-4"
            >
              <p
                class="mb-2.5 text-xs font-medium uppercase tracking-widest text-muted-foreground"
              >
                {{ t("resume.techLabel") }}
              </p>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="(tech, ti) in entry.tech"
                  :key="ti"
                  class="rounded-md border border-border bg-muted px-2.5 py-1 text-xs font-medium text-foreground"
                >
                  {{ tech }}
                </span>
              </div>
            </div>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>
