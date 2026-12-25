import Link from "next/link";
import { cn } from "@/lib/utils";
import { Stack } from "@/components/ui/layout";
import { Text } from "@/components/ui/typography";

interface LogoProps {
  className?: string;
  onClick?: () => void;
}

export function Logo({ className, onClick }: LogoProps) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={cn(
        "tracking-tight text-foreground hover:text-link transition-colors group inline-flex items-center",
        className
      )}
    >
      <Stack as="span" direction="row" align="center" gap="sm">
        <Text as="span" variant="logo-mark" hover="link-color" whitespace="nowrap">
          0xfzz
        </Text>
        <Text as="span" variant="logo-sep">
          |
        </Text>
        <Text as="span" variant="logo-name" hover="link-color" whitespace="nowrap">
          Faiz Nurdiana
        </Text>
      </Stack>
    </Link>
  );
}
