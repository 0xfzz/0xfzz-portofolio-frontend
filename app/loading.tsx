import { Skeleton } from "@/components/ui/skeleton";
import { PageContainer } from "@/components/layout/PageContainer";
import { Stack } from "@/components/ui/layout";

export default function Loading() {
  return (
    <div className="bg-background">
      <PageContainer>
        <Stack gap="md" margin="bottom-2xl" className="max-w-2xl text-left">
          <Skeleton className="h-14 md:h-20 w-3/4" />
          <Skeleton className="h-6 w-2/3" />
          <Stack direction="row" gap="sm-md">
            <Skeleton className="h-11 w-44" />
            <Skeleton className="h-11 w-32" />
          </Stack>
        </Stack>

        <Stack direction="col-md-row" gap="lg" align="start" margin="bottom-2xl">
          <Stack gap="xs" className="flex-1 w-full">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-4/6" />
          </Stack>
          <Stack gap="sm" className="w-full md:w-80 lg:w-96 shrink-0">
            <Skeleton className="h-4 w-32" />
            <Stack direction="wrap" gap="xs">
              {[...Array(6)].map((_, i) => (
                <Skeleton key={i} className="h-6 w-16" />
              ))}
            </Stack>
          </Stack>
        </Stack>

        <Stack gap="md">
          <Stack direction="row" justify="between" align="center">
            <Skeleton className="h-4 w-36" />
            <Skeleton className="h-4 w-16" />
          </Stack>
          <Stack gap="sm-md">
            {[...Array(3)].map((_, i) => (
              <Skeleton key={i} variant="card" size="card-sm" />
            ))}
          </Stack>
        </Stack>
      </PageContainer>
    </div>
  );
}
