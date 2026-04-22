import type { GalleryAsset } from "@/types/gallery";
import { staticGallerySource } from "@/data/staticGallerySource";

export async function loadGalleryAssets(): Promise<GalleryAsset[]> {
  return staticGallerySource.listAssets();
}
