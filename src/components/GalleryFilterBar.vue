<script setup lang="ts">
import { useGalleryStore } from "@/stores/gallery";
import type { Collection } from "@/types/gallery";

const store = useGalleryStore();

const collections: { value: Collection | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "Garden", label: "Garden" },
  { value: "Beachhouse", label: "Beachhouse" },
  { value: "Birds", label: "Birds" },
  { value: "Coastal Sky", label: "Coastal Sky" },
];
</script>

<template>
  <div class="space-y-4 mb-8">
    <div>
      <h2 class="font-display text-lg text-moonlight/80 mb-2">Collection</h2>
      <div
        class="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter by collection"
      >
        <button
          v-for="c in collections"
          :key="c.value"
          type="button"
          class="rounded-full px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-meyer focus-visible:ring-offset-2"
          :class="
            store.activeCollection === c.value
              ? 'bg-moonlight text-seafoam'
              : 'bg-white/80 text-moonlight border border-moonlight/15 hover:border-succulent/50'
          "
          :aria-pressed="store.activeCollection === c.value"
          @click="store.setCollection(c.value)"
        >
          {{ c.label }}
        </button>
      </div>
    </div>
    <div>
      <div class="flex items-center justify-between gap-2 mb-2">
        <h2 class="font-display text-lg text-moonlight/80">Tags</h2>
        <button
          v-if="store.selectedTags.size > 0"
          type="button"
          class="text-xs text-succulent hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-meyer rounded"
          @click="store.clearTags()"
        >
          Clear tags
        </button>
      </div>
      <div
        class="sticky top-[4.5rem] z-30 -mx-4 px-4 py-2 bg-seafoam/90 backdrop-blur-sm border-y border-moonlight/5 sm:border sm:rounded-xl sm:mx-0"
      >
        <div
          class="flex gap-2 overflow-x-auto pb-1"
          role="group"
          aria-label="Filter by tags"
        >
          <button
            v-for="tag in store.allTags"
            :key="tag"
            type="button"
            class="shrink-0 rounded-full px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-meyer focus-visible:ring-offset-2"
            :class="
              store.selectedTags.has(tag)
                ? 'bg-meyer text-moonlight shadow-sm'
                : 'bg-white/70 text-moonlight/90 border border-moonlight/10 hover:border-succulent/40'
            "
            :aria-pressed="store.selectedTags.has(tag)"
            @click="store.toggleTag(tag)"
          >
            {{ tag }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
