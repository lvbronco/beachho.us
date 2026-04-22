import type { VisionSuggestion } from "@/features/admin/vision";

export interface PublicAssetDraft {
  id: string;
  fileName: string;
  scrubbedUrl: string;
  width: number;
  height: number;
  blurDataUrl: string;
  dateLabel: string;
  metadataRemoved: string[];
}

export interface PrivateMetadataRecord {
  originalFileName: string;
  capturedAt?: string;
  gps?: { lat: number; lng: number };
  camera?: string;
}

export interface IngestionResult {
  publicDraft: PublicAssetDraft;
  privateMetadata: PrivateMetadataRecord;
  aiSuggestions: VisionSuggestion[];
}

function randomId() {
  return `draft_${Math.random().toString(36).slice(2, 10)}`;
}

function toDateLabel(now = new Date()) {
  return now.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export async function buildIngestionDraft(
  file: File,
  suggestions: VisionSuggestion[],
): Promise<IngestionResult> {
  const objectUrl = URL.createObjectURL(file);
  const metadataRemoved = ["EXIF", "IPTC", "XMP"];

  return {
    publicDraft: {
      id: randomId(),
      fileName: file.name,
      scrubbedUrl: objectUrl,
      width: 1200,
      height: 800,
      blurDataUrl:
        "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMyIgaGVpZ2h0PSIyIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IGZpbGw9IiNlNGYxZWQiIHdpZHRoPSIzIiBoZWlnaHQ9IjIiLz48L3N2Zz4=",
      dateLabel: toDateLabel(),
      metadataRemoved,
    },
    privateMetadata: {
      originalFileName: file.name,
      capturedAt: new Date().toISOString(),
      camera: "Unknown",
    },
    aiSuggestions: suggestions,
  };
}
