import { ReactNode } from "react";
import { Stack } from "@/components/ui/layout";
import { Text } from "@/components/ui/typography";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  art?: ReactNode;
  children?: ReactNode;
  className?: string;
}

export function PageHeader({
  title,
  subtitle,
  art,
  children,
  className,
}: PageHeaderProps) {
  const heading = (
    <Stack gap="xs" className={art ? "min-w-0 flex-1" : undefined}>
      <Text as="h1" variant="h1">
        {title}
      </Text>
      {subtitle && (
        <Text variant="subtitle" measure="lg">
          {subtitle}
        </Text>
      )}
    </Stack>
  );

  return (
    <Stack gap="sm-md" margin="bottom-header" className={className}>
      {art ? (
        <Stack direction="row" align="center" justify="between" gap="header">
          {heading}
          <Stack
            direction="row"
            align="center"
            justify="center"
            placement="relative"
            className="shrink-0"
          >
            {art}
          </Stack>
        </Stack>
      ) : (
        heading
      )}
      {children}
    </Stack>
  );
}
