"use client";

import React, { useEffect, useRef, useState } from "react";
import { useTheme } from "@/components/theme/ThemeProvider";

interface MermaidRendererProps {
  chart: string;
}

type MermaidApi = typeof import("mermaid").default;

let mermaidPromise: Promise<MermaidApi> | null = null;

function loadMermaid(): Promise<MermaidApi> {
  if (!mermaidPromise) {
    mermaidPromise = import("mermaid")
      .then((mod) => mod.default)
      .catch((error) => {
        mermaidPromise = null;
        throw error;
      });
  }
  return mermaidPromise;
}

export function MermaidRenderer({ chart }: MermaidRendererProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const renderRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hasRendered, setHasRendered] = useState(false);
  const [hasError, setHasError] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      const timeoutId = window.setTimeout(() => setIsVisible(true), 0);
      return () => window.clearTimeout(timeoutId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let cancelled = false;

    const renderChart = async () => {
      try {
        const mermaid = await loadMermaid();
        if (cancelled) return;

        const isDark = resolvedTheme === "dark";
        mermaid.initialize({
          startOnLoad: false,
          theme: "base",
          themeVariables: isDark
            ? {
                primaryColor: "#111114",
                primaryTextColor: "#fafafa",
                primaryBorderColor: "#3f3f46",
                lineColor: "#a1a1aa",
                secondaryColor: "#18181d",
                tertiaryColor: "#111114",
                fontSize: "14px",
                fontFamily: "var(--font-inter), system-ui, sans-serif",
              }
            : {
                primaryColor: "#ffffff",
                primaryTextColor: "#1a1a1a",
                primaryBorderColor: "#1a1a1a",
                lineColor: "#1a1a1a",
                secondaryColor: "#f9f9f9",
                tertiaryColor: "#ffffff",
                fontSize: "14px",
                fontFamily: "var(--font-inter), system-ui, sans-serif",
              },
          securityLevel: "loose",
        });

        const uniqueId = `mermaid-${Math.random().toString(36).substring(2, 9)}`;
        const { svg } = await mermaid.render(uniqueId, chart);

        if (!cancelled && renderRef.current) {
          renderRef.current.innerHTML = svg;
          setHasRendered(true);
          setHasError(false);
        }
      } catch (err) {
        if (!cancelled) {
          console.error("Mermaid parsing error:", err);
          setHasError(true);
        }
      }
    };

    renderChart();

    return () => {
      cancelled = true;
    };
  }, [chart, resolvedTheme, isVisible]);

  return (
    <div className="mermaid" ref={containerRef}>
      {!hasRendered && (
        <span className="text-sm text-meta">
          {hasError ? "Unable to render diagram." : "Loading diagram…"}
        </span>
      )}
      <div ref={renderRef} />
    </div>
  );
}
