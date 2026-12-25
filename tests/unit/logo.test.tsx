import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Logo } from "@/components/navbar/Logo";

describe("Logo typography", () => {
  it("keeps Fira Code only on the 0xfzz mark and lets the name inherit sans typography", () => {
    render(<Logo className="text-lg md:text-2xl" />);
    const link = screen.getByRole("link");
    const mark = screen.getByText("0xfzz");
    const name = screen.getByText("Faiz Nurdiana");

    expect(link).toHaveClass("text-lg", "md:text-2xl");
    expect(mark).toHaveClass("font-mono");
    expect(name).not.toHaveClass("font-mono");
  });

  it("does not let inner wordmark spans override the inherited logo size", () => {
    render(<Logo className="text-lg md:text-2xl" />);
    const mark = screen.getByText("0xfzz");
    const name = screen.getByText("Faiz Nurdiana");
    const separator = screen.getByText("|");

    for (const el of [mark, name, separator]) {
      expect(el.className).not.toMatch(/(^|\s)(?:md:)?text-(?:xs|sm|base|lg|xl|2xl)(\s|$)/);
    }
  });
});
