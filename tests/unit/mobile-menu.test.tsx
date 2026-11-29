import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { MobileMenu } from "@/components/navbar/MobileMenu";
import { ThemeProvider } from "@/components/theme/ThemeProvider";

vi.mock("@/components/resume/DownloadCVButton", () => ({
  DownloadCVButton: (props: { label?: string; className?: string }) => (
    <button type="button" className={props.className}>
      {props.label}
    </button>
  ),
}));

const NAV = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

describe("MobileMenu", () => {
  it("renders a drawer header with Close button, nav links, ThemeToggle, and full-width Download CV", () => {
    const onClose = vi.fn();
    render(
      <ThemeProvider>
        <MobileMenu isOpen onClose={onClose} navigation={NAV} />
      </ThemeProvider>
    );

    const dialog = screen.getByRole("dialog", { name: "Mobile navigation" });
    expect(dialog.className).toContain("overflow-y-auto");
    expect(dialog.className).toContain("max-w-full");

    const closeBtn = screen.getByRole("button", { name: "Close Menu" });
    fireEvent.click(closeBtn);
    expect(onClose).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(2);

    expect(screen.getByRole("button", { name: /Theme preference/ })).toHaveClass("w-full");
    expect(screen.getByRole("button", { name: "Download CV" })).toHaveClass("w-full");
  });
});
