import { act, fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { THEME_STORAGE_KEY } from "@/lib/theme";

function createMatchMediaMock(initialDark: boolean) {
  let matches = initialDark;
  const listeners = new Set<() => void>();

  const mql = {
    get matches() {
      return matches;
    },
    media: "(prefers-color-scheme: dark)",
    onchange: null,
    addEventListener: (_: string, cb: () => void) => listeners.add(cb),
    removeEventListener: (_: string, cb: () => void) => listeners.delete(cb),
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  };

  return {
    matchMedia: vi.fn(() => mql),
    setSystemDark: (next: boolean) => {
      matches = next;
      for (const cb of listeners) cb();
    },
  };
}

describe("ThemeProvider & ThemeToggle dropdown (light / system / dark)", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.classList.remove("dark");
    document.documentElement.style.colorScheme = "";
  });

  it("defaults to system without icons and follows prefers-color-scheme changes", () => {
    const mm = createMatchMediaMock(false);
    Object.defineProperty(window, "matchMedia", { writable: true, value: mm.matchMedia });

    const { container } = render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    );

    const trigger = screen.getByRole("button", { name: /Theme preference/ });
    expect(trigger).toHaveTextContent("System");
    expect(trigger.textContent).not.toContain(":");
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(container.querySelectorAll("[data-icon]")).toHaveLength(0);
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("system");
    expect(document.documentElement.classList.contains("dark")).toBe(false);

    act(() => {
      mm.setSystemDark(true);
    });
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(document.documentElement.style.colorScheme).toBe("dark");
  });

  it("opens dropdown options and switches between light, system, and dark", () => {
    const mm = createMatchMediaMock(false);
    Object.defineProperty(window, "matchMedia", { writable: true, value: mm.matchMedia });

    const { container } = render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    );

    const trigger = screen.getByRole("button", { name: /Theme preference/ });

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("listbox", { name: "Theme options" })).toBeInTheDocument();
    expect(container.querySelectorAll("[data-icon]")).toHaveLength(0);

    fireEvent.click(screen.getByRole("option", { name: "Dark" }));
    expect(trigger).toHaveTextContent("Dark");
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);

    fireEvent.click(trigger);
    fireEvent.click(screen.getByRole("option", { name: "Light" }));
    expect(trigger).toHaveTextContent("Light");
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
    expect(document.documentElement.classList.contains("dark")).toBe(false);

    fireEvent.click(trigger);
    fireEvent.click(screen.getByRole("option", { name: "System" }));
    expect(trigger).toHaveTextContent("System");
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("system");
  });
});
