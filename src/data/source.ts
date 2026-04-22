import type { GalleryAsset } from "@/types/gallery";

export interface GalleryDataSource {
  listAssets(): Promise<GalleryAsset[]>;
}
