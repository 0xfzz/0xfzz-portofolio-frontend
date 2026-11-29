import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { Stack } from "@/components/ui/layout";
import { Text } from "@/components/ui/typography";

interface BlogCardProps {
  date: string;
  tags: string[];
  title: string;
  description: string;
  slug: string;
}

export function BlogCard({ date, tags, title, description, slug }: BlogCardProps) {
  return (
    <Link href={`/blog/${slug}`} className="block group">
      <Card variant="interactive" padding="md">
        <Stack gap="sm-md">
          <Stack direction="row" align="center" gap="md">
            <Text as="span" variant="meta" whitespace="nowrap">
              {date}
            </Text>
            <Stack
              direction="row"
              align="center"
              gap="xs"
              scroll="hidden-x"
            >
              {tags
                .filter((tag) => tag && tag.trim() !== "")
                .map((tag) => (
                  <Badge key={tag} variant="neutral" chip="meta-tag">
                    {tag}
                  </Badge>
                ))}
            </Stack>
          </Stack>

          <Stack gap="xs">
            <Stack direction="row" align="center" gap="xs" className="min-w-0">
              <Text as="h2" variant="h3" tone="link" hover="link-underline">
                {title}
              </Text>
              <Icon name="ArrowRight" size="xs" tone="link" motion="forward" />
            </Stack>
            <Text variant="body" clamp="2">
              {description}
            </Text>
          </Stack>
        </Stack>
      </Card>
    </Link>
  );
}
