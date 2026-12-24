import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

interface DownloadCVButtonProps {
  label: string;
  variant?: "default" | "ink" | "secondary" | "outline" | "outline-link" | "ghost" | "link" | "accent" | "destructive";
  size?: "default" | "sm" | "lg" | "icon" | "action" | "action-lg";
  showIcon?: boolean;
  className?: string;
}

export function DownloadCVButton({
  label,
  variant = "ink",
  size = "lg",
  showIcon = false,
  className,
}: DownloadCVButtonProps) {
  const iconSize = size === "sm" ? "xs" : "sm";

  return (
    <Button asChild size={size} variant={variant} className={className}>
      <a href="/resume.pdf" download="Faiz_Nurdiana_Resume.pdf">
        {showIcon && <Icon name="Download" size={iconSize} />}
        <span>{label}</span>
      </a>
    </Button>
  );
}
