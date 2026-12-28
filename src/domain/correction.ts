export type Explanations = { issue: string; rule: string; example?: string };
export type ProviderMetadata = {
  provider: string;
  model?: string;
  latencyMs?: number;
};
export type CorrectionResult = {
  originalText: string;
  correctedText: string;
  explanations: Explanations[];
  naturalAlternative: string;
  detectedLevel?: "A2" | "B1" | "B2" | "C1";
  provider: ProviderMetadata;
};

export interface CorrectionProvider {
  correct(text: string): Promise<CorrectionResult>;
}
