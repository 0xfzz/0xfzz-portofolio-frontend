import { ContactCard } from "@/components/contact/ContactCard";
import { getContactData, getSiteConfig } from "@/lib/content";
import { notFound } from "next/navigation";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageHeaderArt } from "@/components/layout/PageHeaderArt";
import { Section, Stack } from "@/components/ui/layout";
import { ContactMethod } from "@/lib/types";

export default async function ContactPage() {
  const siteConfig = await getSiteConfig();

  if (siteConfig.visibility?.contact === false) {
    notFound();
  }

  const contactData = await getContactData();

  return (
    <PageContainer>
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
