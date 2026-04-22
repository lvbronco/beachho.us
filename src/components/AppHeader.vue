<script setup lang="ts">
import { RouterLink } from "vue-router";
</script>

<template>
  <header
    class="sticky top-0 z-40 border-b border-moonlight/10 bg-seafoam/95 backdrop-blur-sm"
    role="banner"
  >
    <div
      class="max-w-[1600px] mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-baseline justify-between gap-4"
    >
      <RouterLink
        to="/"
        class="font-display text-2xl sm:text-3xl text-moonlight hover:text-succulent transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-meyer focus-visible:ring-offset-2 rounded"
      >
        Seaside Sanctuary
      </RouterLink>
      <nav class="flex gap-6 text-sm font-medium" aria-label="Main">
        <RouterLink
          to="/"
          end
          class="text-moonlight/80 hover:text-meyer transition-colors focus:outline-none focus-visible:underline"
          active-class="!text-succulent"
        >
          Gallery
        </RouterLink>
        <RouterLink
          to="/admin"
          class="text-moonlight/50 hover:text-moonlight/80 transition-colors focus:outline-none focus-visible:underline"
        >
          Admin
        </RouterLink>
      </nav>
    </div>
  </header>
</template>
