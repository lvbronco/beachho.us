<script setup lang="ts">
import { ref } from "vue";
import type { GalleryAsset } from "@/types/gallery";

const props = defineProps<{
  asset: GalleryAsset;
}>();

const emit = defineEmits<{
  open: [id: string];
}>();

const loaded = ref(false);

function onImgLoad() {
  loaded.value = true;
}
</script>

<template>
  <button
    type="button"
    class="group relative w-full text-left rounded-xl overflow-hidden bg-white shadow-sm border border-moonlight/10 hover:border-succulent/40 hover:shadow-md transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-meyer focus-visible:ring-offset-2"
    :style="{ aspectRatio: `${props.asset.width} / ${props.asset.height}` }"
    @click="emit('open', props.asset.id)"
  >
    <span class="absolute inset-0 z-0 overflow-hidden">
      <img
        :src="props.asset.blurDataUrl"
        alt=""
        class="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-80"
        aria-hidden="true"
      />
      <img
        :src="props.asset.scrubbedUrl"
        :srcset="props.asset.scrubbedSrcSet"
        :sizes="props.asset.sizes ?? '(max-width: 640px) 100vw, (max-width: 1200px) 50vw, 33vw'"
        :alt="props.asset.alt"
        loading="lazy"
        decoding="async"
        class="relative z-[1] w-full h-full object-cover transition-opacity duration-500"
        :class="loaded ? 'opacity-100' : 'opacity-0'"
        :width="props.asset.width"
        :height="props.asset.height"
        @load="onImgLoad"
      />
    </span>
    <span
      class="absolute inset-x-0 bottom-0 z-[2] bg-gradient-to-t from-moonlight/85 to-transparent p-3 pt-10 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity"
    >
      <span class="font-display text-seafoam text-sm">{{
        props.asset.speciesOrSubject
      }}</span>
    </span>
  </button>
</template>
