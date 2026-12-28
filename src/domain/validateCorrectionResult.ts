import type { CorrectionResult } from "./correction";

const LEVELS = ["A2", "B1", "B2", "C1"] as const;

export function isCorrectionResult(value: unknown): value is CorrectionResult {
    if (typeof value !== "object" || value === null) return false;
    const v = value as Record<string, unknown>;
    const explanationOk =
        Array.isArray(v.explanations) &&
        v.explanations.every((item) => {
            if (typeof item !== "object" || item === null) return false;
            const e = item as Record<string, unknown>;
            return (
                typeof e.issue === "string" &&
                typeof e.rule === "string" &&
                (e.example === undefined || typeof e.example === "string")
            );
        });

    const provider =
        typeof v.provider === "object" && v.provider !== null
            ? (v.provider as Record<string, unknown>)
            : null;

    return (
        typeof v.originalText === "string" &&
        typeof v.correctedText === "string" &&
        typeof v.naturalAlternative === "string" &&
        explanationOk &&
        provider !== null &&
        typeof provider.provider === "string" &&
        (v.detectedLevel === undefined ||
            (typeof v.detectedLevel === "string" &&
                (LEVELS as readonly string[]).includes(v.detectedLevel)
            )
        )
    );
}
