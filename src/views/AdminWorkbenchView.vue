<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useAdminStore } from "@/stores/admin";

const store = useAdminStore();
const fileInput = ref<HTMLInputElement | null>(null);

const hasDrafts = computed(() => store.queue.length > 0);

onMounted(() => {
  store.loadPersistedSettings();
});

async function onFilesSelected(event: Event) {
  const input = event.target as HTMLInputElement;
  if (!input.files) {
    return;
  }
  await store.ingestFiles(Array.from(input.files));
  input.value = "";
}

function openFilePicker() {
  fileInput.value?.click();
}
</script>

<template>
  <section class="max-w-5xl mx-auto py-10 space-y-8">
    <header class="space-y-3">
      <h1 class="font-display text-3xl sm:text-4xl text-moonlight">
        Admin workbench
      </h1>
      <p class="text-moonlight/80 max-w-3xl">
        This scaffold models a private ingestion flow: upload files, strip metadata for
        public use, then review AI-assisted suggestions before publishing.
      </p>
    </header>

    <div class="rounded-2xl border border-moonlight/15 bg-white/70 p-6 space-y-4">
      <h2 class="font-display text-xl text-moonlight">Pipeline settings</h2>
      <div class="flex flex-wrap gap-4 text-sm">
        <label class="flex items-center gap-2">
          <span class="text-moonlight/80">Vision provider</span>
          <select
            v-model="store.settings.provider"
            class="rounded border border-moonlight/20 bg-white px-2 py-1"
          >
            <option value="mock">Mock provider</option>
          </select>
        </label>
        <label class="flex items-center gap-2">
          <input v-model="store.settings.preserveMetadata" type="checkbox" />
          <span class="text-moonlight/80">Allow metadata override (default off)</span>
        </label>
      </div>
    </div>

    <div class="rounded-2xl border border-moonlight/15 bg-white/70 p-6 space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <h2 class="font-display text-xl text-moonlight">Upload intake</h2>
        <button
          type="button"
          class="rounded-full bg-moonlight px-4 py-2 text-sm text-seafoam hover:bg-succulent transition-colors"
          @click="openFilePicker"
        >
          Add files
        </button>
      </div>
      <input
        ref="fileInput"
        type="file"
        class="hidden"
        accept="image/*"
        multiple
        @change="onFilesSelected"
      />
      <p v-if="store.isProcessing" class="text-sm text-moonlight/80">
        Processing uploads...
      </p>
      <p v-if="store.error" class="text-sm text-red-800">{{ store.error }}</p>
      <p v-if="!hasDrafts" class="text-sm text-moonlight/65">
        No pending drafts yet. Add images to start metadata scrubbing and review.
      </p>
    </div>

    <div v-if="hasDrafts" class="space-y-4">
      <h2 class="font-display text-xl text-moonlight">Draft review queue</h2>
      <article
        v-for="draft in store.queue"
        :key="draft.publicDraft.id"
        class="grid gap-4 rounded-2xl border border-moonlight/15 bg-white/80 p-4 sm:grid-cols-[180px_1fr]"
      >
        <img
          :src="draft.publicDraft.scrubbedUrl"
          :alt="draft.publicDraft.fileName"
          class="w-full h-36 sm:h-full object-cover rounded-lg border border-moonlight/10"
        />
        <div class="space-y-3">
          <div>
            <h3 class="font-medium text-moonlight">{{ draft.publicDraft.fileName }}</h3>
            <p class="text-xs text-moonlight/70">
              Public metadata removed: {{ draft.publicDraft.metadataRemoved.join(", ") }}
            </p>
          </div>
          <div>
            <p class="text-sm font-medium text-moonlight/85 mb-1">AI suggestions</p>
            <p v-if="draft.aiSuggestions.length === 0" class="text-sm text-moonlight/65">
              Provider unavailable or no confident matches. Manual tagging required.
            </p>
            <ul v-else class="flex flex-wrap gap-2">
              <li
                v-for="item in draft.aiSuggestions"
                :key="`${draft.publicDraft.id}-${item.commonName}`"
                class="rounded-full bg-meyer/40 px-3 py-1 text-xs text-moonlight"
              >
                {{ item.commonName }} ({{ Math.round(item.confidence * 100) }}%)
              </li>
            </ul>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>
