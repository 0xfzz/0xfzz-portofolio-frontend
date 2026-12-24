import { ContactCard } from "@/components/contact/ContactCard";
import { getContactData, getSiteConfig } from "@/lib/content";
import { notFound } from "next/navigation";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageHeaderArt } from "@/components/layout/PageHeaderArt";
import { Section, Stack } from "@/components/ui/layout";
import { ContactMethod } from "@/lib/types";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { getWebPageSchema } from "@/lib/seo/schema";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const [siteConfig, contactData] = await Promise.all([
    getSiteConfig(),
    getContactData(),
  ]);

  if (siteConfig.visibility?.contact === false) {
    return {
      title: "Page Not Found",
      description: "The requested page could not be found.",
      robots: { index: false, follow: false },
    };
  }

  return buildMetadata({
    title: siteConfig.navigation?.contact || "Contact",
    description:
      contactData.subtitle ||
      `Get in touch with ${siteConfig.metadata.name}.`,
    path: "/contact",
  });
}

export default async function ContactPage() {
  const siteConfig = await getSiteConfig();

  if (siteConfig.visibility?.contact === false) {
    notFound();
  }

  const contactData = await getContactData();
  const webPageSchema = getWebPageSchema({
    name: contactData.title,
    description: contactData.subtitle,
    path: "/contact",
  });

  return (
    <PageContainer>
      <JsonLd data={webPageSchema} />
      <PageHeader
        title={contactData.title}
        subtitle={contactData.subtitle}
        art={
          <PageHeaderArt
            src="/images/cat-orange-sit-pixel.svg"
            width={67}
            height={105}
            variant="tall"
          />
        }
      />

      <Section rhythm="section" border="top">
        <Stack gap="sm-md">
          {contactData.methods.map((method: ContactMethod) => (
            <ContactCard
              key={method.platform}
              icon={method.icon}
              title={method.platform}
              subtext={method.label}
              href={method.href}
            />
          ))}
        </Stack>
      </Section>
    </PageContainer>
  );
}
