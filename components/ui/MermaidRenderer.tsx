"use client";

import React, { useEffect, useRef } from "react";
import mermaid from "mermaid";
import { useTheme } from "@/components/theme/ThemeProvider";

interface MermaidRendererProps {
  chart: string;
}

export function MermaidRenderer({ chart }: MermaidRendererProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    if (ref.current) {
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
              fontFamily: "monospace",
            }
          : {
              primaryColor: "#ffffff",
              primaryTextColor: "#1a1a1a",
              primaryBorderColor: "#1a1a1a",
              lineColor: "#1a1a1a",
              secondaryColor: "#f9f9f9",
              tertiaryColor: "#ffffff",
              fontSize: "14px",
              fontFamily: "monospace",
            },
        securityLevel: "loose",
      });

      const uniqueId = `mermaid-${Math.random().toString(36).substring(2, 9)}`;
      mermaid.render(uniqueId, chart).then(({ svg }) => {
        if (ref.current) {
          ref.current.innerHTML = svg;
        }
      }).catch(err => {
         console.error("Mermaid parsing error:", err);
      });
    }
  }, [chart, resolvedTheme]);

  return <div className="mermaid" ref={ref} />;
}
