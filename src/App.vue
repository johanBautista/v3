<script setup lang="ts">
import SiteNav from "@/components/SiteNav.vue";
import HeroSection from "@/components/HeroSection.vue";
import AboutSection from "@/components/AboutSection.vue";
import HighlightsSection from "@/components/HighlightsSection.vue";
import TechStackSection from "@/components/TechStackSection.vue";
import ProjectsSection from "@/components/ProjectsSection.vue";
import StatsSection from "@/components/StatsSection.vue";
import ResumeSection from "@/components/ResumeSection.vue";
import ContactSection from "@/components/ContactSection.vue";
import SiteFooter from "@/components/SiteFooter.vue";
</script>

<template>
  <div class="min-h-screen bg-background">
    <SiteNav />
    <main>
      <HeroSection />
      <AboutSection />
      <ResumeSection />
      <HighlightsSection />
      <TechStackSection />
      <ProjectsSection />
      <!-- <StatsSection /> -->
      <ContactSection />
    </main>
    <SiteFooter />
  </div>
</template>
