/* eslint-disable perfectionist/sort-objects */

import type { MDXComponents } from "mdx/types";
import type { ComponentProps } from "react";

import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utilities";

const components: MDXComponents = {
  // Headings
  h1: ({ children, ...properties }: ComponentProps<"h1">) => (
    <h1
      className="scroll-m-20 text-4xl font-extrabold tracking-tight text-balance"
      {...properties}
    >
      {children}
    </h1>
  ),
  h2: ({ children, ...properties }: ComponentProps<"h2">) => (
    <h2
      className="scroll-m-20 border-b pb-2 text-3xl font-extrabold tracking-tight first:mt-0"
      {...properties}
    >
      {children}
    </h2>
  ),
  h3: ({ children, ...properties }: ComponentProps<"h3">) => (
    <h3
      className="scroll-m-20 text-2xl font-bold tracking-tight"
      {...properties}
    >
      {children}
    </h3>
  ),
  h4: ({ children, ...properties }: ComponentProps<"h4">) => (
    <h4
      className="scroll-m-20 text-xl font-bold tracking-tight"
      {...properties}
    >
      {children}
    </h4>
  ),
  h5: ({ children, ...properties }: ComponentProps<"h5">) => (
    <h5
      className="scroll-m-20 text-lg font-semibold tracking-tight"
      {...properties}
    >
      {children}
    </h5>
  ),
  h6: ({ children, ...properties }: ComponentProps<"h6">) => (
    <h6
      className="scroll-m-20 text-base font-semibold tracking-tight"
      {...properties}
    >
      {children}
    </h6>
  ),
  // Paragraph
  p: ({ children, ...properties }: ComponentProps<"p">) => (
    <p className="leading-7 not-first:mt-6" {...properties}>
      {children}
    </p>
  ),
  // Blockquote
  blockquote: ({ children, ...properties }: ComponentProps<"blockquote">) => (
    <blockquote className="mt-6 border-l-2 pl-6 italic" {...properties}>
      {children}
    </blockquote>
  ),
  // List
  ul: ({ children, ...properties }: ComponentProps<"ul">) => (
    <ul className="my-6 ml-6 list-disc [&>li]:mt-2" {...properties}>
      {children}
    </ul>
  ),
  ol: ({ children, ...properties }: ComponentProps<"ol">) => (
    <ol className="my-6 ml-6 list-decimal [&>li]:mt-2" {...properties}>
      {children}
    </ol>
  ),
  // Emphasis
  em: ({ children, ...properties }: ComponentProps<"em">) => (
    <em className="italic" {...properties}>
      {children}
    </em>
  ),
  // Strong
  strong: ({ children, ...properties }: ComponentProps<"strong">) => (
    <strong className="font-bold" {...properties}>
      {children}
    </strong>
  ),
  // Link
  a: ({ children, href, ...properties }: ComponentProps<"a">) => (
    <a className="cursor-pointer underline" href={href} {...properties}>
      {children}
    </a>
  ),
  // Break
  br: ({ ...properties }: ComponentProps<"br">) => <br {...properties} />,
  // Strikethrough
  del: ({ children, ...properties }: ComponentProps<"del">) => (
    <del className="line-through" {...properties}>
      {children}
    </del>
  ),
  // Horizontal rule
  hr: ({
    orientation = "horizontal",
    ...properties
  }: ComponentProps<typeof Separator>) => (
    <Separator orientation={orientation} {...properties} />
  ),
  // Table
  table: ({ children, ...properties }: ComponentProps<"table">) => (
    <table className="table-auto md:table-fixed" {...properties}>
      {children}
    </table>
  ),
  tr: ({ children, ...properties }: ComponentProps<"tr">) => (
    <tr className="m-0 border-t p-0 even:bg-muted" {...properties}>
      {children}
    </tr>
  ),
  th: ({ children, ...properties }: ComponentProps<"th">) => (
    <th
      className="border px-4 py-2 text-left font-bold [[align=center]]:text-center [[align=right]]:text-right"
      {...properties}
    >
      {children}
    </th>
  ),
  td: ({ children, ...properties }: ComponentProps<"td">) => (
    <td
      className="border px-4 py-2 text-left [[align=center]]:text-center [[align=right]]:text-right"
      {...properties}
    >
      {children}
    </td>
  ),
  // Code block
  pre: ({ children, className, ...properties }: ComponentProps<"pre">) => (
    <pre className={cn("rounded-lg p-4", className)} {...properties}>
      {children}
    </pre>
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
