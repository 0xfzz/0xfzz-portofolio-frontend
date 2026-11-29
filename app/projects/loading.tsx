import { Skeleton } from "@/components/ui/skeleton";
import { PageContainer } from "@/components/layout/PageContainer";
import { LoadingHeader } from "@/components/layout/LoadingHeader";
import { Stack } from "@/components/ui/layout";

export default function ProjectsLoading() {
  return (
    <PageContainer>
      <LoadingHeader hasChildren={true} />

      <Stack gap="sm-md">
        {[...Array(4)].map((_, i) => (
          <Skeleton key={i} variant="card" size="card-sm" />
        ))}
      </Stack>
    </PageContainer>
  );
}
