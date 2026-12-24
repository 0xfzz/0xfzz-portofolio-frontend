import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Highlight, themes } from "prism-react-renderer";
import { MermaidRenderer } from "./MermaidRenderer";
import { Icon } from "./icon";

interface MarkdownRendererProps {
  content: string;
  placeholder?: string;
}

function nodeToText(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(nodeToText).join("");
  }
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return nodeToText(node.props.children);
  }
  return "";
}

function slugifyHeading(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function MarkdownRenderer({
  content,
  placeholder = "*Start writing to see the preview...*",
}: MarkdownRendererProps) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h1: ({ children }) => {
          const id = slugifyHeading(nodeToText(children));
          return (
            <h2
              id={id || undefined}
              className="text-2xl md:text-3xl text-foreground tracking-tight leading-tight mt-8 mb-3 first:mt-0"
            >
              {children}
            </h2>
          );
        },
        h2: ({ children }) => {
          const id = slugifyHeading(nodeToText(children));
          return (
            <h3
              id={id || undefined}
              className="text-xl md:text-2xl text-foreground tracking-tight mt-6 mb-3 border-t border-table-border pt-5 first:mt-0 first:pt-0 first:border-0"
            >
              {children}
            </h3>
          );
        },
        h3: ({ children }) => {
          const id = slugifyHeading(nodeToText(children));
          return (
            <h4
              id={id || undefined}
              className="text-lg text-subtitle mt-5 mb-2"
            >
              {children}
            </h4>
          );
        },
        h4: ({ children }) => {
          const id = slugifyHeading(nodeToText(children));
          return (
            <h5
              id={id || undefined}
              className="text-base text-subtitle mt-4 mb-1.5"
            >
              {children}
            </h5>
          );
        },
        p: ({ children }) => (
          <p className="text-base text-muted-foreground leading-relaxed mb-3.5 last:mb-0 text-pretty break-words">
            {children}
          </p>
        ),
        ul: ({ children }) => (
          <ul className="my-3 space-y-1.5 pl-0 list-none">
            {children}
          </ul>
        ),
        ol: ({ children }) => (
          <ol className="my-3 space-y-1.5 pl-5 list-decimal">
            {children}
          </ol>
        ),
        li: ({ children }) => (
          <li className="flex items-start gap-2.5 text-base text-muted-foreground leading-relaxed">
            <span className="mt-2 shrink-0 w-1.5 h-1.5 rounded-full bg-list-dot" />
            <span>{children}</span>
          </li>
        ),
        blockquote: ({ children }) => (
          <blockquote className="border-l-4 border-quote-border pl-4 my-4 text-meta italic">
            {children}
          </blockquote>
        ),
        hr: () => (
          <hr className="my-6 border-none border-t border-hr" />
        ),
        strong: ({ children }) => (
          <strong className="text-foreground">{children}</strong>
        ),
        em: ({ children }) => (
          <em className="italic text-inherit">{children}</em>
        ),
        code: ({ inline, className, children }: { inline?: boolean; className?: string; children?: React.ReactNode }) => {
          const match = /language-(\w+)/.exec(className || "");
          const language = match ? match[1] : "";
          const codeContent = String(children).replace(/\n$/, "");

          if (language === "mermaid") {
            return <MermaidRenderer chart={codeContent} />;
          }

          if (!inline && codeContent.includes("\n")) {
            return (
              <div className="my-6 rounded-md overflow-hidden border border-table-border shadow-sm">
                <div className="bg-window-bar px-4 py-2.5 flex items-center justify-between border-b border-window-bar-border">
                  <span className="text-xs font-mono text-window-label">
                    {language || "plaintext"}
                  </span>
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-terminal-red" />
                    <div className="w-2.5 h-2.5 rounded-full bg-terminal-yellow" />
                    <div className="w-2.5 h-2.5 rounded-full bg-terminal-green" />
                  </div>
                </div>
                {match ? (
                  <Highlight theme={themes.vsDark} code={codeContent} language={language}>
                    {({ className: highlightClassName, style, tokens, getLineProps, getTokenProps }) => (
                      <pre
                        className={`${highlightClassName} m-0 overflow-x-auto bg-code-block`}
                        style={{
                          ...style,
                          backgroundColor: "transparent",
                          margin: 0,
                          padding: "1.25rem 1.5rem",
                          fontSize: "13px",
                          lineHeight: "1.7",
                        }}
                      >
                        {tokens.map((line, lineIndex) => {
                          const lineProps = getLineProps({ line });
                          return (
                            <span
                              key={lineIndex}
                              {...lineProps}
                              className={`${lineProps.className} block`}
                            >
                              {line.map((token, tokenIndex) => (
                                <span key={tokenIndex} {...getTokenProps({ token })} />
                              ))}
                            </span>
                          );
                        })}
                      </pre>
                    )}
                  </Highlight>
                ) : (
                  <pre className="p-4 md:p-6 overflow-x-auto text-sm font-mono leading-relaxed text-code-text bg-code-block m-0">
                    {codeContent}
                  </pre>
                )}
              </div>
            );
          }

          return (
            <code className="px-1.5 py-0.5 rounded text-sm font-mono text-inline-code bg-inline-code-bg border border-inline-code-border mx-0.5 align-middle">
              {children}
            </code>
          );
        },
        pre: ({ children }) => <>{children}</>,
        table: ({ children }) => (
          <div className="my-8 overflow-x-auto border border-table-border rounded-md">
            <table className="w-full border-collapse text-left text-sm">{children}</table>
          </div>
        ),
        thead: ({ children }) => (
          <thead className="bg-table-head border-b border-table-border">{children}</thead>
        ),
        th: ({ children }) => (
          <th className="px-3 py-2.5 md:px-5 md:py-3 text-xs text-subtitle">
            {children}
          </th>
        ),
        td: ({ children }) => (
          <td className="px-3 py-2.5 md:px-5 md:py-3 text-sm text-muted-foreground border-b border-table-row-border last:border-0 leading-relaxed">
            {children}
          </td>
        ),
        tr: ({ children }) => (
          <tr className="hover:bg-table-row-hover transition-colors">{children}</tr>
        ),
        img: ({ src, alt }) => {
          const altText = alt || "";
          if (process.env.NODE_ENV !== "production" && !altText.trim()) {
            console.warn(
              `Markdown image is missing alt text: ${typeof src === "string" ? src : "[unknown src]"}`
            );
          }
          return (
            // Markdown images come from dynamic content with arbitrary dimensions
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={src}
              alt={altText}
              loading="lazy"
              decoding="async"
              className="max-w-full h-auto rounded-xl border border-border-subtle my-6"
            />
          );
        },
        a: ({ children, href, title }) => {
          const isExternal = href?.startsWith("http");
          return (
            <a
              href={href}
              title={title}
              className="text-link underline decoration-link/40 underline-offset-2 hover:decoration-link transition-colors"
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
            >
              {children}
              {isExternal && (
                <>
                  {" "}
                  <Icon name="ExternalLink" size="xs" tone="link" />
                </>
              )}
            </a>
          );
        },
      }}
    >
      {content || placeholder}
    </ReactMarkdown>
  );
}
