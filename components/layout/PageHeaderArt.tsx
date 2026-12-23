import Image from "next/image";
import { cva, type VariantProps } from "class-variance-authority";
import { Stack } from "@/components/ui/layout";
import { cn } from "@/lib/utils";

const pageHeaderArtVariants = cva("h-auto select-none", {
  variants: {
    variant: {
      wide: "hidden md:block w-40",
      tall: "w-16 md:w-28",
    },
  },
  defaultVariants: {
    variant: "wide",
  },
});

interface PageHeaderArtProps extends VariantProps<typeof pageHeaderArtVariants> {
  src: string;
  width: number;
  height: number;
  mobileSrc?: string;
  mobileWidth?: number;
  mobileHeight?: number;
}

export function PageHeaderArt({
  src,
  width,
  height,
  mobileSrc,
  mobileWidth = width,
  mobileHeight = height,
  variant,
}: PageHeaderArtProps) {
  return (
    <Stack direction="row" align="center" justify="center" aria-hidden="true">
      {mobileSrc ? (
        <>
          <Image
            src={mobileSrc}
            alt=""
            width={mobileWidth}
            height={mobileHeight}
            priority
            className="block md:hidden w-28 h-auto select-none"
          />
          <Image
            src={src}
            alt=""
            width={width}
            height={height}
            priority
            className={cn(pageHeaderArtVariants({ variant }))}
          />
        </>
      ) : (
        <Image
          src={src}
          alt=""
          width={width}
          height={height}
          priority
          className={cn(pageHeaderArtVariants({ variant }))}
        />
      )}
    </Stack>
  );
}
