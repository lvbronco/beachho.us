import { beforeEach, describe, expect, it } from "vitest";
import { createPinia, setActivePinia } from "pinia";
import { useGalleryStore, BATCH } from "@/stores/gallery";

describe("gallery store", () => {
  beforeEach(async () => {
    setActivePinia(createPinia());
    const store = useGalleryStore();
    await store.init();
  });

  it("loads static assets and paginates", () => {
    const store = useGalleryStore();
    expect(store.allAssets.length).toBeGreaterThan(0);
    expect(store.visibleAssets.length).toBe(BATCH);
    store.loadMore();
    expect(store.visibleAssets.length).toBe(BATCH * 2);
  });

  it("filters by collection and tags", () => {
    const store = useGalleryStore();
    store.setCollection("Birds");
    expect(store.filteredAssets.every((asset) => asset.collection === "Birds")).toBe(true);

    const firstTag = store.filteredAssets[0]?.tags[0];
    expect(firstTag).toBeTruthy();
    if (!firstTag) {
      return;
    }
    store.toggleTag(firstTag);
    expect(store.filteredAssets.every((asset) => asset.tags.includes(firstTag))).toBe(true);
  });

  it("cycles lightbox navigation", () => {
    const store = useGalleryStore();
    const firstId = store.filteredAssets[0]?.id;
    expect(firstId).toBeTruthy();
    if (!firstId) {
      return;
    }
    store.openLightbox(firstId);
    const originalIndex = store.lightboxIndex;
    store.stepLightbox(1);
    expect(store.lightboxIndex).not.toBe(originalIndex);
    store.stepLightbox(-1);
    expect(store.lightboxAsset?.id).toBe(firstId);
  });
});
