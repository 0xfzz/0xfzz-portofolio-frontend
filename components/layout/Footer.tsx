import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { Button } from "@/components/ui/button";
import { Container, Section, Stack } from "@/components/ui/layout";
import { Text } from "@/components/ui/typography";

interface FooterData {
  copyright: string;
  tagline: string;
  contactCount?: number;
}

interface ContactMethod {
  platform: string;
  label: string;
  href: string;
  icon: string;
}

interface FooterProps {
  data?: FooterData;
  contacts?: ContactMethod[];
  visibility?: {
    projects?: boolean;
    experiences?: boolean;
    blog?: boolean;
    contact?: boolean;
  };
}

export function Footer({ data, contacts = [] }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const copyrightText =
    data?.copyright.replace("{year}", currentYear.toString()) ||
    `© ${currentYear} 0xfzz. Built with love.`;

  const displayContacts = contacts.slice(0, data?.contactCount || 3);

  return (
    <Section as="footer" rhythm="footer" border="top">
      <Container rhythm="footer">
        <Stack gap="xs">
          <Text variant="label">
            {copyrightText}
          </Text>
          {data?.tagline && (
            <Stack
              direction="wrap"
              align="center"
              justify="md-start"
              gap="sm"
            >
              <Text as="span" variant="meta">{data.tagline}</Text>
              <Text as="span" variant="meta" opacity="40">•</Text>
              <Stack direction="row" align="center" gap="xs" opacity="60">
                <Stack as="span" direction="row" align="center" gap="2xs" title="Frontend Hash">
                  <Text as="span" variant="mono-xs" opacity="50">f:</Text>
                  <Text as="span" variant="mono-xs">{process.env.NEXT_PUBLIC_COMMIT_HASH}</Text>
                </Stack>
                <Text as="span" variant="mono-xs" opacity="20">/</Text>
                <Stack as="span" direction="row" align="center" gap="2xs" title="Content Hash">
                  <Text as="span" variant="mono-xs" opacity="50">c:</Text>
                  <Text as="span" variant="mono-xs">{process.env.NEXT_PUBLIC_CONTENT_COMMIT_HASH}</Text>
                </Stack>
              </Stack>
              <Text as="span" variant="meta" opacity="40">•</Text>
              <Button asChild variant="nav" size="inline">
                <Link href="/components">
                  <Text as="span" variant="meta">Components</Text>
                </Link>
              </Button>
            </Stack>
          )}
        </Stack>

        <Stack direction="row" align="center" gap="lg">
          {displayContacts.map((contact) => (
            <Button
              key={contact.platform}
              asChild
              variant="icon-muted"
              size="icon-sm"
            >
              <Link
                href={contact.href}
                title={contact.platform}
                aria-label={contact.platform}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name={contact.icon} fallback="Globe" size="md" />
              </Link>
            </Button>
          ))}
        </Stack>
      </Container>
    </Section>
  );
}
