export interface VisionSuggestion {
  commonName: string;
  scientificName?: string;
  confidence: number;
  suggestedTags: string[];
}

export interface VisionProvider {
  name: string;
  analyzeImage(input: { fileName: string; mimeType: string }): Promise<VisionSuggestion[]>;
}

export class MockVisionProvider implements VisionProvider {
  name = "mock";

  async analyzeImage(input: {
    fileName: string;
    mimeType: string;
  }): Promise<VisionSuggestion[]> {
    const baseTag = input.mimeType.startsWith("image/") ? "photo" : "asset";
    return [
      {
        commonName: "Coastal Subject",
        confidence: 0.78,
        suggestedTags: [baseTag, "coastal", "review"],
      },
    ];
  }
}

export async function safeAnalyzeImage(
  provider: VisionProvider,
  input: { fileName: string; mimeType: string },
): Promise<VisionSuggestion[]> {
  try {
    return await provider.analyzeImage(input);
  } catch (error) {
    console.error("Vision provider failed; falling back to manual review.", error);
    return [];
  }
}
