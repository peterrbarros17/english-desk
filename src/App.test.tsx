import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("App", () => {
  it("renders the EnglishDesk identity", () => {
    render(<App />);
    expect(
      screen.getByRole("heading", { name: "EnglishDesk" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Your local desktop assistant to practice and improve your English.",
      ),
    ).toBeInTheDocument();
  });
});
