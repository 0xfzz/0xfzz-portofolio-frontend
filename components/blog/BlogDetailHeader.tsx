import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { Stack } from "@/components/ui/layout";
import { Text } from "@/components/ui/typography";

interface BlogDetailHeaderProps {
  tags: string[];
  date: string;
  title: string;
  image?: string;
}

export function BlogDetailHeader({ tags, date, title, image }: BlogDetailHeaderProps) {
  return (
    <Stack gap="md" margin="bottom-xl">
      <Button asChild variant="back" size="inline" className="self-start">
        <Link href="/blog">
          <Icon name="ArrowLeft" size="sm" motion="back" />
          Back to Blog
        </Link>
      </Button>

      <Text as="h1" variant="h1" balance="balance">
        {title}
      </Text>

      <Stack direction="wrap" align="center" gap="meta">
        <Stack direction="wrap" align="center" gap="sm">
          {tags
            .filter((tag) => tag && tag.trim() !== "")
            .map((tag) => (
              <Badge key={tag} variant="secondary" chip="tag">
                {tag}
              </Badge>
            ))}
        </Stack>
        <Text as="span" variant="meta" whitespace="nowrap">
          {date}
        </Text>
      </Stack>

      {image && (
        <Card variant="media-article">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
            priority
          />
        </Card>
      )}
    </Stack>
  );
}
