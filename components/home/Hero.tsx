import Image from "next/image";
import Link from "next/link";
import { DownloadCVButton } from "@/components/resume/DownloadCVButton";
import { Button } from "@/components/ui/button";
import { Container, Section, Stack } from "@/components/ui/layout";
import { Text } from "@/components/ui/typography";
import type { HeroConfig, ResumeData } from "@/lib/types";

export function Hero({
  data,
  resumeData,
  resumeLabel,
  images,
}: {
  data: HeroConfig;
  resumeData: ResumeData;
  resumeLabel: string;
  name?: string;
  images: Record<string, string>;
}) {
  return (
    <>
      <Section rhythm="hero">
        <Container rhythm="hero">
          <Stack gap="md" className="max-w-2xl text-left">
            <Stack direction="wrap" align="end" gap="hero-words">
              {data.title.split(" ").map((word, index) => (
                <Stack key={index} direction="row" align="end" gap="sm-md">
                  {index === 2 && (
                    <Stack margin="bottom-xs" motion="float" placement="relative">
                      <Image
                        className="rounded-2xl -rotate-8 shadow-2xl w-12 h-auto md:w-20"
                        src={images.hero || "/face.JPEG"}
                        alt="smile"
                        width={110}
                        height={140}
                        priority
                      />
                      <Stack placement="photo-badge" motion="fly-in">
                        <Image
                          className="cup-badge w-10 h-auto md:w-16 select-none"
                          src="/images/coffee-cup.svg"
                          alt=""
                          width={38}
                          height={36}
                          loading="eager"
                        />
                      </Stack>
                    </Stack>
                  )}
                  <Text
                    as="h1"
                    variant="display"
                    tone={index === 1 ? "muted" : "default"}
                  >
                    {word}
                  </Text>
                </Stack>
              ))}
            </Stack>
            <Text variant="lede" measure="md">
              {data.subtitle}
            </Text>
            <Stack direction="wrap" gap="sm-md">
              <DownloadCVButton data={resumeData} label={resumeLabel} variant="ink" />
              <Button asChild variant="default" size="lg">
                <Link href="/contact">Get in Touch</Link>
              </Button>
            </Stack>
          </Stack>
        </Container>
      </Section>
      <Image
        src="/images/hero-landscape-light.svg"
        alt=""
        width={384}
        height={114}
        sizes="100vw"
        loading="eager"
        className="w-full h-auto select-none dark:hidden"
      />
      <Image
        src="/images/hero-landscape-dark.svg"
        alt=""
        width={384}
        height={114}
        sizes="100vw"
        loading="eager"
        className="hidden w-full h-auto select-none dark:block"
      />
    </>
  );
}
