import { defineStore } from "pinia";
import { computed, ref, watch } from "vue";
import {
  buildIngestionDraft,
  type IngestionResult,
} from "@/features/admin/ingestion";
import {
  MockVisionProvider,
  safeAnalyzeImage,
  type VisionProvider,
} from "@/features/admin/vision";

type ProviderKind = "mock";
const STORAGE_KEY = "beacho.admin.settings.v1";

interface AdminSettings {
  provider: ProviderKind;
  preserveMetadata: boolean;
}

export const useAdminStore = defineStore("admin", () => {
  const settings = ref<AdminSettings>({
    provider: "mock",
    preserveMetadata: false,
  });
  const queue = ref<IngestionResult[]>([]);
  const isProcessing = ref(false);
  const error = ref<string | null>(null);

  function loadPersistedSettings() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return;
    }
    try {
      const parsed = JSON.parse(raw) as Partial<AdminSettings>;
      settings.value = {
        provider: parsed.provider === "mock" ? parsed.provider : "mock",
        preserveMetadata: Boolean(parsed.preserveMetadata),
      };
    } catch (cause) {
      console.error("Failed to parse admin settings.", cause);
    }
  }

  watch(
    settings,
    (value) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    },
    { deep: true },
  );

  const activeProvider = computed<VisionProvider>(() => new MockVisionProvider());

  async function ingestFiles(files: File[]) {
    if (files.length === 0) {
      return;
    }
    isProcessing.value = true;
    error.value = null;
    try {
      for (const file of files) {
        const suggestions = await safeAnalyzeImage(activeProvider.value, {
          fileName: file.name,
          mimeType: file.type,
        });
        const draft = await buildIngestionDraft(file, suggestions);
        queue.value.unshift(draft);
      }
    } catch (cause) {
      error.value = "Upload processing failed. Please retry.";
      console.error(cause);
    } finally {
      isProcessing.value = false;
    }
  }

  return {
    settings,
    queue,
    isProcessing,
    error,
    loadPersistedSettings,
    ingestFiles,
  };
});
