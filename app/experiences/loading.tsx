import { Skeleton } from "@/components/ui/skeleton";
import { PageContainer } from "@/components/layout/PageContainer";
import { LoadingHeader } from "@/components/layout/LoadingHeader";
import { Card } from "@/components/ui/card";
import { Grid, Stack } from "@/components/ui/layout";

export default function ExperiencesLoading() {
  return (
    <PageContainer>
      <LoadingHeader />

      <Stack gap="lg" margin="bottom-2xl">
        <Skeleton className="h-4 w-32" />
        <Stack gap="xl">
          {[...Array(3)].map((_, i) => (
            <Stack key={i} gap="lg" className="group">
              <Stack direction="col-md-row" align="md-baseline" justify="between" gap="sm">
                <Stack direction="wrap" align="baseline" gap="baseline">
                  <Skeleton className="h-8 w-64" />
                  <Skeleton className="h-4 w-24" />
                </Stack>
                <Skeleton className="h-4 w-24" />
              </Stack>

              <Stack as="ul" gap="md">
                {[...Array(3)].map((_, j) => (
                  <Stack key={j} as="li" direction="row" align="start" gap="sm-md">
                    <Skeleton variant="circle" size="dot" />
                    <Stack gap="sm" className="w-full">
                      <Skeleton className="h-4 w-full" />
                      {j === 0 && <Skeleton className="h-4 w-5/6" />}
                    </Stack>
                  </Stack>
                ))}
              </Stack>

              <Stack direction="wrap" gap="sm">
                {[...Array(4)].map((_, j) => (
                  <Skeleton key={j} variant="default" className="h-6 w-16" />
                ))}
              </Stack>
            </Stack>
          ))}
        </Stack>
      </Stack>

      <Stack gap="lg" margin="bottom-3xl">
        <Skeleton className="h-4 w-24" />
        <Stack gap="xl">
          {[...Array(2)].map((_, i) => (
            <Stack key={i} direction="col-md-row" align="md-baseline" justify="between" gap="sm">
              <Stack gap="sm">
                <Skeleton className="h-7 w-64" />
                <Skeleton className="h-4 w-40" />
              </Stack>
              <Stack align="start" gap="sm" className="text-left md:items-end md:text-right">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-3 w-32" />
              </Stack>
            </Stack>
          ))}
        </Stack>
      </Stack>

      <Stack gap="lg" margin="bottom-3xl">
        <Skeleton className="h-4 w-32" />
        <Grid cols="2" gap="lg">
          {[...Array(2)].map((_, i) => (
            <Card key={i} variant="subtle" padding="md">
              <Stack gap="sm-md">
                <Stack direction="row" justify="between" align="start" gap="md">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-3 w-12" />
                </Stack>
                <Skeleton className="h-3 w-1/2" />
                <Stack gap="sm">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                </Stack>
              </Stack>
            </Card>
          ))}
        </Grid>
      </Stack>
    </PageContainer>
  );
}
