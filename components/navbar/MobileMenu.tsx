"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DownloadCVButton } from "@/components/resume/DownloadCVButton";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Section, Stack } from "@/components/ui/layout";
import type { ResumeData } from "@/lib/types";
import { Logo } from "./Logo";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navigation: { label: string; href: string }[];
  resumeData?: ResumeData;
}

export function MobileMenu({ isOpen, onClose, navigation, resumeData }: MobileMenuProps) {
  const pathname = usePathname();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div>
      <Section
        as="div"
        surface="scrim"
        onClick={onClose}
        className="fixed inset-0 z-40"
      />

      <Section
        as="div"
        surface="drawer"
        border="left"
        padding="drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className="fixed right-0 top-0 bottom-0 z-50 w-80 max-w-full overflow-y-auto flex flex-col"
      >
        <Stack as="nav" gap="sm">
          <Stack direction="row" align="center" justify="between" gap="sm" margin="bottom-md">
            <Logo className="text-lg" onClick={onClose} />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={onClose}
              aria-label="Close Menu"
            >
              <Icon name="Close" size="lg" />
            </Button>
          </Stack>
          {navigation.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href || pathname?.startsWith(link.href + "/");

            return (
              <Button
                key={link.label}
                asChild
                variant={isActive ? "nav-mobile-active" : "nav-mobile"}
                size="inline"
              >
                <Link href={link.href} onClick={onClose}>
                  {link.label}
                </Link>
              </Button>
            );
          })}
        </Stack>

        <Stack margin="auto-top" gap="sm" padding="top-xl" border="top">
          <ThemeToggle placement="up" fullWidth className="w-full" />
          <DownloadCVButton
            data={resumeData}
            label="Download CV"
            variant="ink"
            className="w-full"
          />
        </Stack>
      </Section>
    </div>
  );
}
