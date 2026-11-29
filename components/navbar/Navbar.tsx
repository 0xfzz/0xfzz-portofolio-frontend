"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { DownloadCVButton } from "@/components/resume/DownloadCVButton";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Container, Stack } from "@/components/ui/layout";
import type { ResumeData } from "@/lib/types";
import { MobileMenu } from "./MobileMenu";
import { Logo } from "./Logo";

interface NavbarProps {
  title?: string;
  navigation: {
    home: string;
    projects: string;
    experiences: string;
    blog: string;
    contact: string;
  };
  visibility?: {
    projects?: boolean;
    experiences?: boolean;
    blog?: boolean;
    contact?: boolean;
  };
  resumeData?: ResumeData;
}

export function Navbar({ navigation, visibility, resumeData }: NavbarProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setIsOpen(false);
  }

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const NAV_LINKS = [
    { label: navigation.home, href: "/" },
    { label: navigation.projects, href: "/projects" },
    { label: navigation.experiences, href: "/experiences" },
    { label: navigation.blog, href: "/blog" },
    { label: navigation.contact, href: "/contact" },
  ];

  const activeLinks = NAV_LINKS.filter((link) => {
    if (link.href === "/") return true;
    if (link.href === "/projects") return visibility?.projects !== false;
    if (link.href === "/experiences") return visibility?.experiences !== false;
    if (link.href === "/blog") return visibility?.blog !== false;
    if (link.href === "/contact") return visibility?.contact !== false;
    return true;
  });

  return (
    <div>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 bg-background/70 backdrop-blur-md border-b border-border/40",
          !isOpen && "z-50"
        )}
      >
        <Container rhythm="navbar">
          <Logo className="text-lg md:text-2xl" />

          {/* Desktop Links */}
          <Stack direction="row" align="center" gap="lg" className="hidden md:flex">
            {activeLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : link.href.startsWith("/#")
                    ? false
                    : pathname === link.href || pathname?.startsWith(link.href + "/");

              return (
                <Button
                  key={link.label}
                  asChild
                  variant={isActive ? "nav-active" : "nav"}
                  size="nav"
                >
                  <Link href={link.href}>
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-foreground" />
                    )}
                  </Link>
                </Button>
              );
            })}
          </Stack>

          {/* Desktop Theme, CV & Mobile Toggle */}
          <Stack direction="row" align="center" gap="sm">
            <div className="hidden md:block">
              <ThemeToggle />
            </div>
            <div className="hidden md:block">
              <DownloadCVButton
                data={resumeData}
                label="Download CV"
                variant="ink"
                size="sm"
              />
            </div>
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle Menu"
              >
                <Icon name={isOpen ? "Close" : "Menu"} size="lg" />
              </Button>
            </div>
          </Stack>
        </Container>
      </nav>
      <MobileMenu
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        navigation={activeLinks}
        resumeData={resumeData}
      />
    </div>
  );
}
