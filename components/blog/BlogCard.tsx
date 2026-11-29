import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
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
                  <Badge key={tag} variant="secondary" chip="meta-tag">
                    {tag}
                  </Badge>
                ))}
            </Stack>
          </Stack>

          <Stack gap="xs">
            <Text as="h2" variant="h3" hover="ink">
              {title}
            </Text>
            <Text variant="body" clamp="2">
              {description}
            </Text>
          </Stack>
        </Stack>
      </Card>
    </Link>
  );
}
