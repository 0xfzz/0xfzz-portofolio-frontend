"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Stack } from "@/components/ui/layout";
import { useTheme } from "@/components/theme/ThemeProvider";
import type { ThemeMode } from "@/lib/theme";

const THEME_OPTIONS: { value: ThemeMode; label: string }[] = [
  { value: "light", label: "Light" },
  { value: "system", label: "System" },
  { value: "dark", label: "Dark" },
];

const emptySubscribe = () => () => {};

interface ThemeToggleProps {
  placement?: "down" | "up";
  fullWidth?: boolean;
  className?: string;
}

export function ThemeToggle({
  placement = "down",
  fullWidth = false,
  className,
}: ThemeToggleProps) {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const isMounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const activeTheme = isMounted ? theme : "system";
  const activeLabel =
    THEME_OPTIONS.find((option) => option.value === activeTheme)?.label ?? "System";

  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className={className}>
      <Stack placement="relative">
        <Button
          type="button"
          variant="outline"
          size="sm"
          align={fullWidth ? "full" : "default"}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-label={`Theme preference (${activeLabel})`}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {activeLabel}
        </Button>

        {isOpen && (
          <Stack placement={placement === "up" ? "dropdown-menu-up" : "dropdown-menu"}>
            <Card variant="dropdown">
              <Stack role="listbox" aria-label="Theme options" gap="2xs">
                {THEME_OPTIONS.map((option) => {
                  const isSelected = activeTheme === option.value;
                  return (
                    <Button
                      key={option.value}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      variant={isSelected ? "dropdown-item-active" : "dropdown-item"}
                      size="sm"
                      align="full"
                      onClick={() => {
                        setTheme(option.value);
                        setIsOpen(false);
                      }}
                    >
                      {option.label}
                    </Button>
                  );
                })}
              </Stack>
            </Card>
          </Stack>
        )}
      </Stack>
    </div>
  );
}
