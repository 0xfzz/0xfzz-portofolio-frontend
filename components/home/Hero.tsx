import Image from "next/image";
import Link from "next/link";
import { HeroLandscape } from "@/components/home/HeroLandscape";
import { DownloadCVButton } from "@/components/resume/DownloadCVButton";
import { Button } from "@/components/ui/button";
import { Container, Section, Stack } from "@/components/ui/layout";
import { Text } from "@/components/ui/typography";
import type { HeroConfig } from "@/lib/types";

const HERO_AVATAR_WIDTHS = [128, 256] as const;

function buildSrcSet(extension: "avif" | "webp" | "jpg") {
  return HERO_AVATAR_WIDTHS.map(
    (width) => `/images/hero-avatar-${width}.${extension} ${width}w`
  ).join(", ");
}

export function Hero({
  data,
  resumeLabel,
  name,
  images,
}: {
  data: HeroConfig;
  resumeLabel: string;
  name?: string;
  images: Record<string, string>;
}) {
  const heroImage = images.hero;
  const useLocalHero = !heroImage || heroImage.includes("/assets/landing-page/person.jpg");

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
                      {useLocalHero ? (
                        <picture>
                          <source
                            type="image/avif"
                            srcSet={buildSrcSet("avif")}
                            sizes="(min-width: 768px) 80px, 48px"
                          />
                          <source
                            type="image/webp"
                            srcSet={buildSrcSet("webp")}
                            sizes="(min-width: 768px) 80px, 48px"
                          />
                          {/* Local build-generated avatar variants avoid a remote image-optimizer cold miss. */}
                          <img
                            className="rounded-2xl -rotate-8 shadow-2xl w-12 h-auto md:w-20"
                            src="/images/hero-avatar-256.jpg"
                            srcSet={buildSrcSet("jpg")}
                            sizes="(min-width: 768px) 80px, 48px"
                            alt={name ?? "Faiz Nurdiana"}
                            width={110}
                            height={140}
                            fetchPriority="high"
                            decoding="async"
                          />
                        </picture>
                      ) : (
                        <Image
                          className="rounded-2xl -rotate-8 shadow-2xl w-12 h-auto md:w-20"
                          src={heroImage}
                          alt={name ?? "Faiz Nurdiana"}
                          width={110}
                          height={140}
                          loading="eager"
                          fetchPriority="high"
                        />
                      )}
                      <Stack placement="photo-badge" motion="fly-in">
                        <Image
                          className="cup-badge w-10 h-auto md:w-16 select-none"
                          src="/images/coffee-cup.svg"
                          alt=""
                          aria-hidden="true"
                          width={38}
                          height={36}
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
              <DownloadCVButton label={resumeLabel} variant="ink" />
              <Button asChild variant="default" size="lg">
                <Link href="/contact">Get in Touch</Link>
              </Button>
            </Stack>
          </Stack>
        </Container>
      </Section>
      <HeroLandscape />
    </>
  );
}
