import { ReactNode } from "react";
import { Container } from "@/components/ui/layout";

interface PageContainerProps {
  children: ReactNode;
  className?: string;
  maxWidth?: "max-w-3xl" | "max-w-4xl" | "max-w-5xl" | "max-w-6xl" | "max-w-7xl" | "max-w-none";
}

export function PageContainer({
  children,
  className,
  maxWidth,
}: PageContainerProps) {
  return (
    <Container rhythm="page" maxWidth={maxWidth} className={className}>
      {children}
    </Container>
  );
}
