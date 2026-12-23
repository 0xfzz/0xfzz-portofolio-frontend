import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/layout/PageHeader";
import { Stack } from "@/components/ui/layout";

interface TagFilterHeaderProps {
  title: string;
  subtitle: string;
  tags: string[];
  activeTag: string;
  onTagClick: (tag: string) => void;
  art?: ReactNode;
}

export function TagFilterHeader({ title, subtitle, tags, activeTag, onTagClick, art }: TagFilterHeaderProps) {
  return (
    <PageHeader title={title} subtitle={subtitle} art={art}>
      <Stack direction="wrap" gap="sm">
        {tags.filter(tag => tag && tag.trim() !== "").map((tag) => (
          <Badge
            key={tag}
            variant="neutral"
            chip={activeTag === tag ? "filter-active" : "filter-inactive"}
            onClick={() => onTagClick(tag)}
          >
            {tag}
          </Badge>
        ))}
      </Stack>
    </PageHeader>
  );
}
