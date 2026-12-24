import { ImageResponse } from "next/og";
import { getSiteConfig } from "@/lib/content";
import { getBaseUrl } from "@/lib/utils";
import {
  loadOgFonts,
  OG_CONTENT_TYPE,
  OG_SIZE,
  renderOgCard,
} from "@/lib/og-image";

export const alt =
  "Faiz Nurdiana — Backend Developer & Cybersecurity Enthusiast";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const siteConfig = await getSiteConfig();
  const domain = new URL(getBaseUrl()).host.replace(/^www\./, "");

  return new ImageResponse(
    renderOgCard({
      prompt: "0xfzz@portfolio:~$ whoami",
      eyebrow: "PORTFOLIO",
      title: siteConfig.metadata.name,
      subtitle: siteConfig.hero.subtitle,
      meta: [domain],
      brand: `${siteConfig.metadata.name} · ${domain}`,
    }),
    {
      ...OG_SIZE,
      fonts: await loadOgFonts(),
    }
  );
}
