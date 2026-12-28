import { describe, expect, it } from "vitest";
import { isCorrectionResult } from "./validateCorrectionResult";

const valid = {
    originalText: "I has a bug.",
    correctedText: "I have a bug",
    explanations: [
        {
            issue: "Concordância",
            rule: "Use have com I.",
            example: "I have a bug.",
        },
    ],
    naturalAlternative: "I found a bug.",
    detectedLevel: "B1",
    provider: { provider: "mock", model: "mock-v1", latencyMs: 10 },
};

describe("isCorrectionResult", () => {
    it("accepts a valid result", () => {
        expect(isCorrectionResult(valid)).toBe(true);
        expect(isCorrectionResult({ ...valid, detectedLevel: "C9" })).toBe(false);
    });

    it("rejects malformed results", () => {
        expect(isCorrectionResult(null)).toBe(false);
        expect(isCorrectionResult({})).toBe(false);
        expect(isCorrectionResult({ ...valid, correctedText: 123 })).toBe(false);
        expect(isCorrectionResult({ ...valid, explanations: "nope" })).toBe(false);
        expect(isCorrectionResult({ ...valid, provider: {} })).toBe(false);
    });
});
