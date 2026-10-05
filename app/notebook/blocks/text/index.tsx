import Link from "next/link";
import type { HTMLAttributes, ReactNode } from "react";

function renderMarkdown(content: string): ReactNode[] {
  const formatPattern =
    /(\*\*.+?\*\*|__.+?__|\*.+?\*|_.+?_|~~.+?~~|`.+?`|\[[^\]]+\]\([^)]+\))/g;

  return content.split(formatPattern).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("__") && part.endsWith("__")) {
      return <u key={index}>{part.slice(2, -2)}</u>;
    }
    if (part.startsWith("~~") && part.endsWith("~~")) {
      return <del key={index}>{part.slice(2, -2)}</del>;
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={index}>{part.slice(1, -1)}</em>;
    }
    if (part.startsWith("_") && part.endsWith("_")) {
      return <em key={index}>{part.slice(1, -1)}</em>;
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={index}
          className="rounded bg-background-soft px-1 py-0.5 font-mono text-[0.92em]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      if (/^(https?:\/\/|mailto:|\/|#)/i.test(href)) {
        return (
          <Link
            key={index}
            href={href}
            className="cursor-pointer text-primary underline underline-offset-2"
          >
            {label}
          </Link>
        );
      }
      return label;
    }
    return part;
  });
}

function TextBlock(props: HTMLAttributes<HTMLParagraphElement>) {
  const content =
    typeof props.children === "string"
      ? renderMarkdown(props.children)
      : props.children;

  return (
    <p
      {...props}
      title="Clique para editar este texto"
      className={`max-w-[690px] cursor-text whitespace-pre-wrap rounded-control text-[12px] leading-[1.8] text-foreground-muted transition hover:bg-primary-soft/20 ${props.className ?? ""}`}
    >
      {content}
    </p>
  );
}

export default TextBlock;
