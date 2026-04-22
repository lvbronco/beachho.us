import defaults from "./gallery.defaults.json";
import type { GalleryDataSource } from "@/data/source";
import type { GalleryAsset } from "@/types/gallery";

const overrides = import.meta.glob<{ default: GalleryAsset[] }>("./gallery.json", {
  eager: true,
});

const userModule = overrides["./gallery.json"];
const staticAssets = (userModule?.default ?? defaults) as GalleryAsset[];

export const staticGallerySource: GalleryDataSource = {
  async listAssets() {
    return staticAssets;
  },
};
