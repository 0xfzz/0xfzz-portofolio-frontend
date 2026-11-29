import { Skeleton } from "@/components/ui/skeleton";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section, Stack } from "@/components/ui/layout";

export default function ProjectDetailLoading() {
  return (
    <PageContainer>
      <Stack gap="md" margin="bottom-xl">
        <Skeleton className="h-6 w-32" />
        <Stack direction="row" gap="sm">
          <Skeleton variant="badge" className="h-6 w-24" />
          <Skeleton variant="badge" className="h-6 w-20" />
        </Stack>
        <Skeleton className="h-7 md:h-8 w-2/3 max-w-2xl" />
        <Skeleton className="h-4 w-full max-w-2xl" />

        <Skeleton variant="hero" size="media-article" />
      </Stack>

      <Section rhythm="section" border="top">
        <Stack gap="sm">
          <Skeleton className="h-4 w-28" />
          <Stack direction="row" gap="sm-md">
            <Skeleton className="h-10 w-32" />
            <Skeleton className="h-10 w-32" />
          </Stack>
        </Stack>
      </Section>

      <Section rhythm="section" border="top">
        <Stack gap="lg">
          {[...Array(2)].map((_, i) => (
            <Stack key={i} gap="md">
              <Skeleton className="h-8 w-48" />
              <Stack gap="sm">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-11/12" />
                <Skeleton className="h-4 w-5/6" />
              </Stack>
            </Stack>
          ))}
        </Stack>
      </Section>
    </PageContainer>
  );
}
