import { Skeleton } from "@/components/ui/skeleton";
import { PageContainer } from "@/components/layout/PageContainer";
import { Container, Stack } from "@/components/ui/layout";
import { cn } from "@/lib/utils";

export default function BlogDetailLoading() {
  return (
    <PageContainer maxWidth="max-w-none">
      <Stack gap="xl" margin="bottom-2xl">
        <Container maxWidth="max-w-4xl">
          <Stack gap="xl" className="w-full text-left">
            <Skeleton className="h-6 w-32" />
            <Stack gap="lg">
              <Stack direction="row" align="center" gap="md">
                <Skeleton variant="badge" className="h-6 w-24" />
                <Skeleton className="h-4 w-20" />
              </Stack>
              <Skeleton className="h-7 md:h-8 w-full" />
              <Skeleton className="h-7 md:h-8 w-2/3" />
            </Stack>
          </Stack>
        </Container>

        <Container maxWidth="max-w-4xl">
          <Skeleton variant="card" size="media-article" />
        </Container>
      </Stack>

      <Container maxWidth="max-w-4xl">
        <Stack gap="lg">
          <Stack direction="row" gap="md">
            <Skeleton className="h-20 w-20 shrink-0" />
            <Stack gap="sm-md" className="w-full">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
            </Stack>
          </Stack>
          {[...Array(10)].map((_, i) => (
            <Skeleton
              key={i}
              className={cn(
                "h-4",
                i % 3 === 0 ? "w-full" : i % 3 === 1 ? "w-11/12" : "w-5/6"
              )}
            />
          ))}
        </Stack>
      </Container>
    </PageContainer>
  );
}
