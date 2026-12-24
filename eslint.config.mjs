import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import { plugin as shadcn } from "@shadcn/lint";

const SPACING_TOKEN_RE =
  /^-?(?:p|px|py|pt|pr|pb|pl|ps|pe|pbs|pbe|m|mx|my|mt|mr|mb|ml|ms|me|mbs|mbe|gap|gap-x|gap-y|space-x|space-y)-/;

function stripModifiers(token) {
  const idx = token.lastIndexOf(":");
  return idx === -1 ? token : token.slice(idx + 1);
}

function extractStringLiterals(node, out = []) {
  if (!node) return out;
  if (node.type === "Literal" && typeof node.value === "string") {
    out.push({ node, value: node.value });
  } else if (node.type === "TemplateLiteral") {
    for (const q of node.quasis) {
      if (q.value?.raw) out.push({ node: q, value: q.value.raw });
    }
    for (const expr of node.expressions) {
      extractStringLiterals(expr, out);
    }
  } else if (node.type === "JSXExpressionContainer") {
    extractStringLiterals(node.expression, out);
  } else if (node.type === "CallExpression") {
    for (const arg of node.arguments) {
      extractStringLiterals(arg, out);
    }
  } else if (node.type === "ConditionalExpression") {
    extractStringLiterals(node.consequent, out);
    extractStringLiterals(node.alternate, out);
  } else if (node.type === "LogicalExpression") {
    extractStringLiterals(node.left, out);
    extractStringLiterals(node.right, out);
  } else if (node.type === "ArrayExpression") {
    for (const el of node.elements) {
      extractStringLiterals(el, out);
    }
  }
  return out;
}

const designSystemPlugin = {
  rules: {
    "no-raw-spacing": {
      meta: {
        type: "problem",
        docs: {
          description:
            "Disallow raw padding, margin, and gap/space classes outside components/ui primitives.",
        },
        schema: [],
        messages: {
          rawSpacing:
            "Raw spacing class '{{token}}' is not allowed outside components/ui. Use a layout/spacing primitive (Container, Section, Stack, Grid, Card) or component variant prop.",
        },
      },
      create(context) {
        return {
          JSXAttribute(node) {
            const name = node.name?.name;
            if (name !== "className" && name !== "class") return;
            for (const { node: target, value } of extractStringLiterals(node.value)) {
              for (const raw of value.split(/\s+/)) {
                if (!raw) continue;
                const base = stripModifiers(raw);
                if (SPACING_TOKEN_RE.test(base)) {
                  context.report({
                    node: target,
                    messageId: "rawSpacing",
                    data: { token: raw },
                  });
                }
              }
            }
          },
        };
      },
    },
  },
};

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    plugins: { shadcn, "design-system": designSystemPlugin },
    settings: {
      shadcn: {
        ui: "@/components/ui",
        mergeFunctions: ["cn"],
        variantFunctions: ["cva"],
        note: "See docs/frontend-conventions.md and /components gallery for reusable primitives.",
      },
    },
    rules: {
      "shadcn/no-restyle": [
        "error",
        {
          allow: ["layout"],
          deny: [
            "p-*",
            "px-*",
            "py-*",
            "pt-*",
            "pr-*",
            "pb-*",
            "pl-*",
            "ps-*",
            "pe-*",
            "m-*",
            "mx-*",
            "my-*",
            "mt-*",
            "mr-*",
            "mb-*",
            "ml-*",
            "ms-*",
            "me-*",
            "gap-*",
            "gap-x-*",
            "gap-y-*",
            "space-x-*",
            "space-y-*",
          ],
          message: {
            default:
              "Do not restyle <{{component}}> with raw spacing or appearance classes. Use its variants/sizes or a layout primitive.",
          },
        },
      ],
      "shadcn/no-raw-colors": "error",
      "shadcn/no-arbitrary-values": "error",
      "shadcn/no-inline-styles": "error",
      "shadcn/no-unknown-classes": "error",
      "shadcn/require-static-classes": "error",
    },
  },
  {
    files: ["app/**/*.{ts,tsx,js,jsx}", "components/**/*.{ts,tsx,js,jsx}"],
    ignores: ["components/ui/**"],
    rules: {
      "design-system/no-raw-spacing": "error",
    },
  },
  {
    files: ["components/ui/**"],
    rules: {
      "shadcn/no-restyle": "off",
    },
  },
  {
    files: ["components/ui/MarkdownRenderer.tsx"],
    rules: {
      // SyntaxHighlighter's `style` prop accepts a Prism theme object, not an inline CSS style.
      "shadcn/no-inline-styles": "off",
    },
  },
  {
    files: ["lib/cv/**"],
    rules: {
      "shadcn/no-inline-styles": "off",
      "shadcn/no-raw-colors": "off",
      "shadcn/no-arbitrary-values": "off",
    },
  },
  {
    files: [
      "app/**/opengraph-image.tsx",
      "app/**/twitter-image.tsx",
      "lib/og-image.tsx",
      "lib/og-theme.ts",
    ],
    rules: {
      // ImageResponse (Satori) only accepts inline styles and literal colors;
      // it cannot read CSS variables or design-system classes.
      "shadcn/no-inline-styles": "off",
      "shadcn/no-raw-colors": "off",
      "shadcn/no-arbitrary-values": "off",
      "shadcn/no-unknown-classes": "off",
      "shadcn/require-static-classes": "off",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
