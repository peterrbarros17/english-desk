import type {
  CorrectionProvider,
  CorrectionResult,
} from "../domain/correction";

export class MockCorrectionProvider implements CorrectionProvider {
  async correct(text: string): Promise<CorrectionResult> {
    const startedAt = Date.now();

    await new Promise((resolve) => setTimeout(resolve, 800));

    const result: CorrectionResult = {
      originalText: text,
      correctedText: "I fixed the bug, but I still need to test it.",
      explanations: [
        {
          issue: "Tempo verbal",
          rule: "Use o passado simples para uma ação concluída no passado.",
          example: "I fixed the bug.",
        },
        {
          issue: "Clareza",
          rule: 'Use "need to" para expressar necessidade de forma natural.',
          example: "I still need to test it.",
        },
      ],
      naturalAlternative:
        "I fixed the bug, but I still need to test it before opening the PR.",
      detectedLevel: "B1",
      provider: {
        provider: "mock",
        model: "mock-v1",
        latencyMs: Date.now() - startedAt,
      },
    };

    return result;
  }
}
