/** Public-safe fields only; no GPS or raw EXIF in the gallery manifest. */
export type Collection = "Garden" | "Beachhouse" | "Birds" | "Coastal Sky";

export interface GalleryAsset {
  id: string;
  /** Public CDN or static path to scrubbed image (no sensitive metadata in file). */
  scrubbedUrl: string;
  /** Optional responsive descriptors, e.g. Cloudflare Images variants. */
  scrubbedSrcSet?: string;
  sizes?: string;
  width: number;
  height: number;
  /** Tiny placeholder for blur-up (LQIP). */
  blurDataUrl: string;
  collection: Collection;
  tags: string[];
  dateLabel: string;
  speciesOrSubject: string;
  scientificName?: string;
  alt: string;
}
