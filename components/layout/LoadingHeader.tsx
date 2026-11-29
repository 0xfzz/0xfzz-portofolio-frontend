import { Skeleton } from "@/components/ui/skeleton";
import { Stack } from "@/components/ui/layout";

interface LoadingHeaderProps {
  className?: string;
  hasSubtitle?: boolean;
  hasChildren?: boolean;
}

export function LoadingHeader({
  className,
  hasSubtitle = true,
  hasChildren = false,
}: LoadingHeaderProps) {
  return (
    <Stack gap="sm-md" margin="bottom-header" className={className}>
      <Stack gap="xs">
        <Skeleton className="h-7 md:h-8 w-48 max-w-md" />

        {hasSubtitle && (
          <Stack gap="xs">
            <Skeleton className="h-4 w-2/3 max-w-xl" />
            <Skeleton className="h-4 w-1/2 max-w-lg" />
          </Stack>
        )}
      </Stack>

      {hasChildren && (
        <Stack direction="wrap" gap="sm" padding="top-xs">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} variant="circle" size="chip" />
          ))}
        </Stack>
      )}
    </Stack>
  );
}
