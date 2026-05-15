import type { ComponentPropsWithoutRef } from "react";
import Link from "next/link";


type HeadingProps = ComponentPropsWithoutRef<"h2">;
type ParagraphProps = ComponentPropsWithoutRef<"p">;
type AnchorProps = ComponentPropsWithoutRef<"a">;
type ListProps = ComponentPropsWithoutRef<"ul">;
type ListItemProps = ComponentPropsWithoutRef<"li">;
type BlockquoteProps = ComponentPropsWithoutRef<"blockquote">;
type PreProps = ComponentPropsWithoutRef<"pre">;
type CodeProps = ComponentPropsWithoutRef<"code">;
type HrProps = ComponentPropsWithoutRef<"hr">;
type StrongProps = ComponentPropsWithoutRef<"strong">;
type EmProps = ComponentPropsWithoutRef<"em">;

function H2({ className, children, ...props }: HeadingProps) {
  return (
    <h2
      className={`text-3xl font-semibold tracking-tight mt-12 mb-4 text-text ${className ?? ""}`}
      {...props}
    >
      {children}
    </h2>
  );
}

function H3({ className, children, ...props }: HeadingProps) {
  return (
    <h3
      className={`text-2xl font-semibold mt-8 mb-3 text-text ${className ?? ""}`}
      {...props}
    >
      {children}
    </h3>
  );
}

function H4({ className, children, ...props }: ComponentPropsWithoutRef<"h4">) {
  return (
    <h4
      className={`text-xl font-semibold mt-6 mb-2 text-text ${className ?? ""}`}
      {...props}
    >
      {children}
    </h4>
  );
}

function P({ className, children, ...props }: ParagraphProps) {
  return (
    <p
      className={`text-base leading-relaxed text-text mb-4 ${className ?? ""}`}
      {...props}
    >
      {children}
    </p>
  );
}

function A({ href, className, children, ...props }: AnchorProps) {
  const isInternal = href?.startsWith("/") || href?.startsWith("#");

  if (isInternal && href) {
    return (
      <Link
        href={href}
        className={`text-accent underline underline-offset-2 hover:text-accent-hover transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${className ?? ""}`}
        {...props}
      >
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={`text-accent underline underline-offset-2 hover:text-accent-hover transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${className ?? ""}`}
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    >
      {children}
    </a>
  );
}

function Ul({ className, children, ...props }: ListProps) {
  return (
    <ul
      className={`list-disc list-outside pl-6 mb-4 space-y-1 text-text ${className ?? ""}`}
      {...props}
    >
      {children}
    </ul>
  );
}

function Ol({ className, children, ...props }: ComponentPropsWithoutRef<"ol">) {
  return (
    <ol
      className={`list-decimal list-outside pl-6 mb-4 space-y-1 text-text ${className ?? ""}`}
      {...props}
    >
      {children}
    </ol>
  );
}

function Li({ className, children, ...props }: ListItemProps) {
  return (
    <li className={`leading-relaxed ${className ?? ""}`} {...props}>
      {children}
    </li>
  );
}

function Blockquote({ className, children, ...props }: BlockquoteProps) {
  return (
    <blockquote
      className={`border-l-4 border-accent pl-4 py-1 my-6 text-text-muted italic ${className ?? ""}`}
      {...props}
    >
      {children}
    </blockquote>
  );
}

function Pre({ className, children, ...props }: PreProps) {
  return (
    <pre
      className={`bg-bg-muted rounded-lg p-4 overflow-x-auto my-6 text-sm font-mono border border-border ${className ?? ""}`}
      {...props}
    >
      {children}
    </pre>
  );
}

function Code({ className, children, ...props }: CodeProps) {
  // Block code (inside <pre>) inherits pre's styles; this targets inline code only.
  const isBlock = className?.includes("language-");
  if (isBlock) {
    return (
      <code className={className} {...props}>
        {children}
      </code>
    );
  }
  return (
    <code
      className={`bg-bg-muted text-accent-text text-sm font-mono px-1.5 py-0.5 rounded border border-border ${className ?? ""}`}
      {...props}
    >
      {children}
    </code>
  );
}

function Hr({ className, ...props }: HrProps) {
  return (
    <hr
      className={`border-border my-10 ${className ?? ""}`}
      {...props}
    />
  );
}

function Strong({ className, children, ...props }: StrongProps) {
  return (
    <strong className={`font-semibold text-text ${className ?? ""}`} {...props}>
      {children}
    </strong>
  );
}

function Em({ className, children, ...props }: EmProps) {
  return (
    <em className={`italic ${className ?? ""}`} {...props}>
      {children}
    </em>
  );
}

function Table({ className, children, ...props }: ComponentPropsWithoutRef<"table">) {
  return (
    <div className="my-6 overflow-x-auto overflow-hidden rounded-xl border border-border">
      <table className={`w-full border-collapse text-sm ${className ?? ""}`} {...props}>
        {children}
      </table>
    </div>
  );
}

function Thead({ children, ...props }: ComponentPropsWithoutRef<"thead">) {
  return <thead className="border-b border-border bg-bg-subtle" {...props}>{children}</thead>;
}

function Tbody({ children, ...props }: ComponentPropsWithoutRef<"tbody">) {
  return <tbody {...props}>{children}</tbody>;
}

function Tr({ children, ...props }: ComponentPropsWithoutRef<"tr">) {
  return <tr className="border-t border-border" {...props}>{children}</tr>;
}

function Th({ className, children, ...props }: ComponentPropsWithoutRef<"th">) {
  return (
    <th className={`px-4 py-3 text-left text-xs font-semibold uppercase tracking-widest text-text-subtle ${className ?? ""}`} {...props}>
      {children}
    </th>
  );
}

function Td({ className, children, ...props }: ComponentPropsWithoutRef<"td">) {
  return (
    <td className={`px-4 py-3 text-sm text-text-muted ${className ?? ""}`} {...props}>
      {children}
    </td>
  );
}

export const mdxComponents = {
  h2: H2,
  h3: H3,
  h4: H4,
  p: P,
  a: A,
  ul: Ul,
  ol: Ol,
  li: Li,
  blockquote: Blockquote,
  pre: Pre,
  code: Code,
  hr: Hr,
  strong: Strong,
  em: Em,
  table: Table,
  thead: Thead,
  tbody: Tbody,
  tr: Tr,
  th: Th,
  td: Td,
};
