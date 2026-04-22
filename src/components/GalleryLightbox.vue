<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from "vue";
import { useGalleryStore } from "@/stores/gallery";

const store = useGalleryStore();
const panelRef = ref<HTMLElement | null>(null);
const closeBtnRef = ref<HTMLButtonElement | null>(null);
const prevFocused = ref<HTMLElement | null>(null);

function onKeydown(e: KeyboardEvent) {
  if (!store.lightboxAsset) {
    return;
  }
  if (e.key === "Tab") {
    trapFocus(e);
    return;
  }
  if (e.key === "Escape") {
    e.preventDefault();
    store.closeLightbox();
    return;
  }
  if (e.key === "ArrowRight") {
    e.preventDefault();
    store.stepLightbox(1);
    return;
  }
  if (e.key === "ArrowLeft") {
    e.preventDefault();
    store.stepLightbox(-1);
  }
}

function focusableEls(): HTMLElement[] {
  const panel = panelRef.value;
  if (!panel) {
    return [];
  }
  return Array.from(
    panel.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    ),
  ).filter((el) => !el.hasAttribute("disabled") && el.tabIndex !== -1);
}

function trapFocus(e: KeyboardEvent) {
  const els = focusableEls();
  if (els.length === 0) {
    e.preventDefault();
    return;
  }
  const first = els[0];
  const last = els[els.length - 1];
  const active = document.activeElement as HTMLElement | null;
  if (e.shiftKey && active === first) {
    e.preventDefault();
    last.focus();
    return;
  }
  if (!e.shiftKey && active === last) {
    e.preventDefault();
    first.focus();
  }
}

const lightboxNeighbors = computed(() => {
  const i = store.lightboxIndex;
  const list = store.filteredAssets;
  if (i < 0 || list.length < 2) {
    return [] as string[];
  }
  const prev = list[(i - 1 + list.length) % list.length];
  const next = list[(i + 1) % list.length];
  return [prev.scrubbedUrl, next.scrubbedUrl];
});

watch(
  () => store.lightboxAssetId,
  async (id) => {
    if (id) {
      prevFocused.value = document.activeElement as HTMLElement | null;
      document.body.style.overflow = "hidden";
      await nextTick();
      closeBtnRef.value?.focus();
    } else {
      document.body.style.overflow = "";
      prevFocused.value?.focus();
      prevFocused.value = null;
    }
  },
);

watch(lightboxNeighbors, (urls) => {
  for (const url of urls) {
    const img = new Image();
    img.src = url;
  }
});

onMounted(() => {
  window.addEventListener("keydown", onKeydown);
});
onUnmounted(() => {
  window.removeEventListener("keydown", onKeydown);
  document.body.style.overflow = "";
});

function onBackdropClick(e: MouseEvent) {
  if (e.target === panelRef.value) {
    store.closeLightbox();
  }
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="store.lightboxAsset"
      class="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-moonlight/92 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      :aria-label="store.lightboxAsset.speciesOrSubject"
    >
      <div
        ref="panelRef"
        class="relative max-w-[min(96vw,1200px)] max-h-[90vh] w-full flex flex-col items-center"
        @click="onBackdropClick"
      >
        <button
          ref="closeBtnRef"
          type="button"
          class="absolute -top-2 right-0 sm:-right-2 z-[110] rounded-full bg-seafoam text-moonlight px-4 py-2 text-sm font-semibold shadow-lg hover:bg-meyer focus:outline-none focus-visible:ring-2 focus-visible:ring-meyer"
          @click="store.closeLightbox()"
        >
          Close
        </button>
        <div
          class="relative mt-10 max-h-[min(78vh,900px)] w-full flex items-center justify-center"
          @click.stop
        >
          <img
            :src="store.lightboxAsset.scrubbedUrl"
            :srcset="store.lightboxAsset.scrubbedSrcSet"
            :sizes="store.lightboxAsset.sizes ?? '96vw'"
            :alt="store.lightboxAsset.alt"
            class="max-h-[min(78vh,900px)] w-auto max-w-full object-contain rounded-lg shadow-2xl"
            :width="store.lightboxAsset.width"
            :height="store.lightboxAsset.height"
            fetchpriority="high"
          />
        </div>
        <div
          class="mt-6 w-full max-w-2xl rounded-xl bg-seafoam/95 border border-moonlight/10 px-6 py-4 text-moonlight shadow-inner"
          @click.stop
        >
          <p class="font-display text-2xl text-moonlight">
            {{ store.lightboxAsset.speciesOrSubject }}
          </p>
          <p
            v-if="store.lightboxAsset.scientificName"
            class="mt-1 text-sm italic text-moonlight/70"
          >
            {{ store.lightboxAsset.scientificName }}
          </p>
          <dl class="mt-4 grid gap-2 text-sm sm:grid-cols-2">
            <div>
              <dt class="text-moonlight/50 font-medium uppercase tracking-wide text-xs">
                Date
              </dt>
              <dd>{{ store.lightboxAsset.dateLabel }}</dd>
            </div>
            <div>
              <dt class="text-moonlight/50 font-medium uppercase tracking-wide text-xs">
                Collection
              </dt>
              <dd>{{ store.lightboxAsset.collection }}</dd>
            </div>
            <div class="sm:col-span-2">
              <dt class="text-moonlight/50 font-medium uppercase tracking-wide text-xs">
                Tags
              </dt>
              <dd class="flex flex-wrap gap-1.5 mt-1">
                <span
                  v-for="t in store.lightboxAsset.tags"
                  :key="t"
                  class="inline-flex rounded-full bg-meyer/30 px-2 py-0.5 text-xs text-moonlight"
                  >{{ t }}</span
                >
              </dd>
            </div>
          </dl>
          <p class="mt-4 text-xs text-moonlight/45">
            {{ store.lightboxIndex + 1 }} / {{ store.filteredAssets.length }}
          </p>
        </div>
      </div>
    </div>
  </Teleport>
</template>
