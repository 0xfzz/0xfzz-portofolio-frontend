"use client";

import { useSyncExternalStore } from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { ResumePDF } from "@/lib/cv/ResumePDF";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Stack } from "@/components/ui/layout";
import { cn } from "@/lib/utils";
import type { ResumeData } from "@/lib/types";

interface DownloadCVButtonProps {
  label: string;
  data?: ResumeData;
  variant?: "default" | "ink" | "secondary" | "outline" | "outline-link" | "ghost" | "link" | "accent" | "destructive";
  size?: "default" | "sm" | "lg" | "icon" | "action" | "action-lg";
  showIcon?: boolean;
  className?: string;
}

const emptySubscribe = () => () => {};

export function DownloadCVButton({
  label,
  data,
  variant = "ink",
  size = "lg",
  showIcon = false,
  className,
}: DownloadCVButtonProps) {
  const isMounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const iconSize = size === "sm" ? "xs" : "sm";

  if (!isMounted || !data) {
    return (
      <Button size={size} variant={variant} className={className}>
        {showIcon && <Icon name="Download" size={iconSize} />}
        {label}
      </Button>
    );
  }

  return (
    <PDFDownloadLink
      document={<ResumePDF data={data} />}
      fileName={`${data.name.replace(/\s+/g, "_")}_Resume.pdf`}
      className={cn(
        "inline-block",
        className?.includes("w-full") && "w-full",
        className?.includes("sm:w-auto") && "sm:w-auto"
      )}
    >
      {({ loading }) => (
        <Button
          size={size}
          variant={variant}
          className={className}
          disabled={loading}
          asChild={false}
        >
          <Stack as="span" direction="row" align="center" gap="sm">
            {showIcon && <Icon name="Download" size={iconSize} />}
            <span>{loading ? "Preparing..." : label}</span>
          </Stack>
        </Button>
      )}
    </PDFDownloadLink>
  );
}
