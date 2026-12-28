import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import userEvent from "@testing-library/user-event";
import App from "./App";

const { correctMock } = vi.hoisted(() => ({
  correctMock: vi.fn(),
}));

vi.mock("./services/mockCorrectionProvider", () => ({
  MockCorrectionProvider: class {
    correct = correctMock;
  },
}));

const sampleResult = {
  originalText: "I has a bug.",
  correctedText: "I have a bug.",
  explanations: [
    {
      issue: "Concordância",
      rule: "Use 'have' com 'I'.",
      example: "I have a bug.",
    },
  ],
  naturalAlternative: "I found a bug.",
  detectedLevel: "B1" as const,
  provider: { provider: "mock", model: "mock-v1", latencyMs: 10 },
};

describe("App", () => {
  beforeEach(() => {
    correctMock.mockReset();
  });

  it("shows a helpful message for empty input and does not call provider", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Correct" }));

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Please enter some English text to correct.",
    );
    expect(correctMock).not.toHaveBeenCalled();
  });

  it("shows loading state while correcting", async () => {
    correctMock.mockReturnValue(new Promise(() => {}));
    render(<App />);

    fireEvent.change(screen.getByLabelText("Your English text"), {
      target: { value: "I has a bug" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Correct" }));

    expect(
      screen.getByRole("button", { name: "Correcting..." }),
    ).toBeDisabled();
  });

  it("renders original, corrected, alternative and explanations on success", async () => {
    correctMock.mockResolvedValue(sampleResult);
    render(<App />);

    fireEvent.change(screen.getByLabelText("Your English text"), {
      target: { value: "I has a bug." },
    });

    fireEvent.click(screen.getByRole("button", { name: "Correct" }));

    expect(
      await screen.findByRole("heading", { name: "Original" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("I has a bug.", { selector: "p" }),
    ).toBeInTheDocument();
    expect(screen.getByText("I have a bug.")).toBeInTheDocument();
    expect(screen.getByText("I found a bug.")).toBeInTheDocument();
    expect(screen.getByText(/Concordância/)).toBeInTheDocument();
  });

  it("shows a friendly error when provider fails", async () => {
    correctMock.mockRejectedValue(new Error("boom"));
    render(<App />);

    fireEvent.change(screen.getByLabelText("Your English text"), {
      target: { value: "I has a bug." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Correct" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Could not correct the text. Please try again.",
    );
  });

  it("copies only the corrected text", async () => {
    correctMock.mockResolvedValue(sampleResult);
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    render(<App />);

    fireEvent.change(screen.getByLabelText("Your English text"), {
      target: { value: "I has a bug." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Correct" }));
    fireEvent.click(
      await screen.findByRole("button", { name: "Copy corrected" }),
    );

    expect(writeText).toHaveBeenCalledTimes(1);
    expect(writeText).toHaveBeenCalledWith("I have a bug.");
  });

  it("supports keyboard navigation", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.tab();
    expect(screen.getByLabelText("Your English text")).toHaveFocus();
  });
});
