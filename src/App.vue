<script setup lang="ts">
import { RouterView } from "vue-router";
import AppHeader from "@/components/AppHeader.vue";
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[120] focus:bg-meyer focus:text-moonlight focus:px-3 focus:py-2 focus:rounded"
    >
      Skip to main content
    </a>
    <AppHeader />
    <main id="main" class="flex-1 w-full max-w-[1600px] mx-auto px-4 sm:px-6 pb-16">
      <RouterView />
    </main>
    <footer class="border-t border-moonlight/10 py-6 text-center text-sm text-moonlight/60">
      <p>Seaside Sanctuary - Encinitas coast</p>
    </footer>
  </div>
</template>
