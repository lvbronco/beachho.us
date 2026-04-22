<script setup lang="ts">
import GalleryImageCard from "@/components/GalleryImageCard.vue";
import { useGalleryStore } from "@/stores/gallery";

const store = useGalleryStore();

function onOpen(id: string) {
  store.openLightbox(id);
}
</script>

<template>
  <TransitionGroup
    name="gallery-tile"
    tag="div"
    class="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4"
    enter-active-class="transition duration-300 ease-out"
    leave-active-class="transition duration-200 ease-in"
    move-class="transition duration-300 ease-out"
  >
    <div
      v-for="asset in store.visibleAssets"
      :key="asset.id"
      class="break-inside-avoid mb-4"
    >
      <GalleryImageCard :asset="asset" @open="onOpen" />
    </div>
  </TransitionGroup>
  <p
    v-if="store.filteredAssets.length === 0"
    class="text-center py-16 text-moonlight/60 font-medium"
  >
    No pieces match these filters.
  </p>
</template>

<style scoped>
.gallery-tile-enter-from,
.gallery-tile-leave-to {
  opacity: 0;
  transform: scale(0.98);
}
</style>
