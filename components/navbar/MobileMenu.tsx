"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DownloadCVButton } from "@/components/resume/DownloadCVButton";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { Button } from "@/components/ui/button";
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
        className="fixed right-0 top-0 bottom-0 z-50 w-70 flex flex-col"
      >
        <Stack as="nav" gap="lg">
          <Stack margin="bottom-md">
            <Logo className="text-xl" onClick={onClose} />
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
