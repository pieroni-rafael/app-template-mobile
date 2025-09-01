import { marked } from "marked";
import { memo, useMemo } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkBreaks from "remark-breaks";

function parseMarkdownIntoBlocks(markdown) {
  if (!markdown || typeof markdown !== "string") {
    return [""];
  }

  try {
    const tokens = marked.lexer(markdown);
    return tokens.map((token) => token.raw);
  } catch (error) {
    console.warn("Error parsing markdown:", error);
    return [markdown]; // Fallback to original content
  }
}

const MemoizedMarkdownBlock = memo(
  ({ content, messageRole }) => {
    return (
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkBreaks]}
        components={{
          // Customize markdown components to match chat styling
          p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
          h1: ({ children }) => <h1 className="text-lg font-bold mb-2">{children}</h1>,
          h2: ({ children }) => <h2 className="text-base font-bold mb-2">{children}</h2>,
          h3: ({ children }) => <h3 className="text-sm font-bold mb-1">{children}</h3>,
          br: () => <br />,
          strong: ({ children }) => (
            <strong className="font-semibold">{children}</strong>
          ),
          em: ({ children }) => <em className="italic">{children}</em>,
          ul: ({ children }) => (
            <ul className="list-disc list-inside mb-2 space-y-1">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal list-inside mb-2 space-y-1">
              {children}
            </ol>
          ),
          li: ({ children }) => <li className="ml-2">{children}</li>,
          blockquote: ({ children }) => (
            <blockquote className="border-l-2 border-primary/50 pl-3 my-2 italic">
              {children}
            </blockquote>
          ),
          code: ({ inline, children }) =>
            inline ? (
              <code className="bg-muted px-1 py-0.5 rounded text-xs">
                {children}
              </code>
            ) : (
              <pre className="bg-muted p-2 rounded overflow-x-auto text-xs">
                <code>{children}</code>
              </pre>
            ),
          a: ({ children, href }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline hover:no-underline"
            >
              {children}
            </a>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    );
  },
  (prevProps, nextProps) => {
    // Only re-render if content actually changed
    if (prevProps.content !== nextProps.content) return false;
    if (prevProps.messageRole !== nextProps.messageRole) return false;
    return true;
  }
);

MemoizedMarkdownBlock.displayName = "MemoizedMarkdownBlock";

export const MemoizedMarkdown = memo(
  ({ content, id, messageRole }) => {
    const blocks = useMemo(() => parseMarkdownIntoBlocks(content), [content]);

    return blocks.map((block, index) => (
      <MemoizedMarkdownBlock
        content={block}
        key={`${id}-block_${index}`}
        messageRole={messageRole}
      />
    ));
  },
  (prevProps, nextProps) => {
    // Only re-render if content or id changed
    if (prevProps.content !== nextProps.content) return false;
    if (prevProps.id !== nextProps.id) return false;
    if (prevProps.messageRole !== nextProps.messageRole) return false;
    return true;
  }
);

MemoizedMarkdown.displayName = "MemoizedMarkdown";
