import { Skeleton } from "@/components/ui/skeleton";
import { PageContainer } from "@/components/layout/PageContainer";
import { LoadingHeader } from "@/components/layout/LoadingHeader";
import { Section, Stack } from "@/components/ui/layout";

export default function ContactLoading() {
  return (
    <PageContainer>
      <LoadingHeader />

      <Section rhythm="section" border="top">
        <Stack gap="sm-md">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} variant="card" size="card-sm" />
          ))}
        </Stack>
      </Section>
    </PageContainer>
  );
}
