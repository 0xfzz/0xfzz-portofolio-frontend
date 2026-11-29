import { ReactNode } from "react";
import { Stack } from "@/components/ui/layout";
import { Text } from "@/components/ui/typography";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  children?: ReactNode;
  className?: string;
}

export function PageHeader({
  title,
  subtitle,
  children,
  className,
}: PageHeaderProps) {
  return (
    <Stack gap="sm-md" margin="bottom-header" className={className}>
      <Stack gap="xs">
        <Text as="h1" variant="h1">
          {title}
        </Text>
        {subtitle && (
          <Text variant="subtitle" measure="lg">
            {subtitle}
          </Text>
        )}
      </Stack>
      {children}
    </Stack>
  );
}
