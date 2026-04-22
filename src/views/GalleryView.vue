<script setup lang="ts">
import { onMounted, onUnmounted } from "vue";
import GalleryFilterBar from "@/components/GalleryFilterBar.vue";
import GalleryLightbox from "@/components/GalleryLightbox.vue";
import GalleryMasonry from "@/components/GalleryMasonry.vue";
import { useGalleryStore } from "@/stores/gallery";

const store = useGalleryStore();

let ticking = false;
function checkScroll() {
  const el = document.documentElement;
  const remaining = el.scrollHeight - el.scrollTop - el.clientHeight;
  const threshold = el.scrollHeight * 0.2;
  if (remaining <= threshold) {
    store.loadMore();
  }
}

function onScroll() {
  if (ticking) {
    return;
  }
  ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    checkScroll();
  });
}

onMounted(() => {
  void store.init();
  window.addEventListener("scroll", onScroll, { passive: true });
  checkScroll();
});
onUnmounted(() => {
  window.removeEventListener("scroll", onScroll);
});
</script>

<template>
  <div>
    <section aria-labelledby="gallery-heading" class="pt-6 sm:pt-10">
      <h1
        id="gallery-heading"
        class="font-display text-4xl sm:text-5xl text-moonlight mb-2"
      >
        The Infinite Sanctuary
      </h1>
      <p class="max-w-2xl text-moonlight/75 text-lg mb-8">
        Flora, fauna, and light along the Encinitas coast - a living archive in
        the Botanical Coast palette.
      </p>
      <GalleryFilterBar v-if="!store.isLoading && !store.loadError" />
      <p v-if="store.isLoading" class="rounded-lg bg-white/50 p-4 text-moonlight/80">
        Loading gallery...
      </p>
      <p
        v-else-if="store.loadError"
        class="rounded-lg border border-red-300/40 bg-red-100/40 p-4 text-red-950"
      >
        {{ store.loadError }}
      </p>
      <GalleryMasonry v-else />
      <div
        v-if="store.hasMore"
        class="flex justify-center mt-10"
      >
        <button
          type="button"
          class="rounded-full border border-moonlight/20 bg-white px-6 py-2 text-sm font-medium text-moonlight hover:border-succulent/50 hover:text-succulent focus:outline-none focus-visible:ring-2 focus-visible:ring-meyer"
          @click="store.loadMore()"
        >
          Load more
        </button>
      </div>
    </section>
    <GalleryLightbox />
  </div>
</template>
