import { fireEvent, render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Badge } from "@/components/ui/badge";

const BASE =
  "inline-flex items-center border transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2";
const SECONDARY = " border-transparent hover:bg-secondary/20";
const BASE_HEADER =
  "inline-flex items-center border focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2";

const EXPECTED: Record<string, string> = {
  overlay: `${BASE}${SECONDARY} bg-chip text-foreground border-none px-2.5 py-1 text-xs rounded-md shadow-sm`,
  "overlay-sm": `${BASE}${SECONDARY} bg-chip text-foreground border-none px-2.5 py-1 text-xs rounded-md shadow-sm`,
  "stack-lg": `${BASE}${SECONDARY} px-5 py-2.5 text-sm bg-chip/80 text-subtitle border-none rounded-md`,
  "meta-tag": `${BASE}${SECONDARY} bg-chip/40 text-subtitle border-none px-2.5 py-1 text-xs rounded-md whitespace-nowrap`,
  tag: `${BASE}${SECONDARY} bg-chip/40 text-subtitle border-none px-2.5 py-1 text-xs rounded-md`,
  "tag-sm": `${BASE}${SECONDARY} bg-chip/40 text-subtitle border-none px-2.5 py-1 text-xs rounded-md`,
  experience: `${BASE}${SECONDARY} bg-accent text-subtitle border-none px-2.5 py-1 text-xs rounded-md`,
  tech: `${BASE}${SECONDARY} bg-accent text-subtitle border-none px-2.5 py-1 text-xs rounded-md`,
  "filter-active": `${BASE_HEADER} border-transparent hover:bg-secondary/20 px-4 py-1.5 text-xs rounded-md transition-all cursor-pointer border-none bg-foreground text-background`,
  "filter-inactive": `${BASE_HEADER} border-transparent px-4 py-1.5 text-xs rounded-md transition-all cursor-pointer border-none bg-chip/80 text-subtitle hover:bg-chip hover:text-foreground`,
};

describe("Badge chip variants render pinned class strings", () => {
  const chips = Object.keys(EXPECTED) as Array<
    | "overlay"
    | "overlay-sm"
    | "stack-lg"
    | "meta-tag"
    | "tag"
    | "tag-sm"
    | "experience"
    | "tech"
    | "filter-active"
    | "filter-inactive"
  >;
  for (const chip of chips) {
    it(chip, () => {
      const { container } = render(
        <Badge variant="secondary" chip={chip}>
          {chip}
        </Badge>
      );
      expect(container.firstElementChild!.className).toBe(EXPECTED[chip]);
    });
  }
});

describe("Badge non-chip consumers stay byte-identical (additive axis)", () => {
  it.each([
    [
      "default",
      "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
    ],
    [
      "secondary",
      "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary/10 text-secondary hover:bg-secondary/20",
    ],
    [
      "neutral",
      "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent cursor-default select-none",
    ],
    [
      "destructive",
      "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
    ],
    [
      "outline",
      "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 text-foreground",
    ],
  ] as const)("%s variant output unchanged", (variant, expected) => {
    const { container } = render(<Badge variant={variant}>x</Badge>);
    expect(container.firstElementChild!.className).toBe(expected);
  });

  it("renders a div and passes onClick through", () => {
    const onClick = vi.fn();
    const { container, getByText } = render(
      <Badge variant="secondary" chip="filter-inactive" onClick={onClick}>
        React
      </Badge>
    );
    expect(container.firstElementChild!.tagName).toBe("DIV");
    fireEvent.click(getByText("React"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("merges an allowed layout className on top of the variant", () => {
    const { container } = render(
      <Badge variant="secondary" className="w-full">
        x
      </Badge>
    );
    expect(container.firstElementChild!.className).toBe(
      "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary/10 text-secondary hover:bg-secondary/20 w-full"
    );
  });
});
