import Link from "next/link";
import { Stack } from "@/components/ui/layout";
import { Text } from "@/components/ui/typography";

export interface BreadcrumbNavItem {
  name: string;
  path: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbNavItem[] }) {
  return (
    <Stack
      as="nav"
      aria-label="Breadcrumb"
      direction="wrap"
      align="center"
      gap="xs"
      margin="bottom-sm"
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <Stack
            key={`${item.path}-${item.name}`}
            direction="row"
            align="center"
            gap="xs"
          >
            {index > 0 && (
              <Text as="span" variant="meta" aria-hidden="true">
                ›
              </Text>
            )}
            {isLast ? (
              <Text as="span" variant="meta" aria-current="page">
                {item.name}
              </Text>
            ) : (
              <Link href={item.path}>
                <Text as="span" variant="meta" tone="link">
                  {item.name}
                </Text>
              </Link>
            )}
          </Stack>
        );
      })}
    </Stack>
  );
}
