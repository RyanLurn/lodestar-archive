import type { RehypeShikiOptions } from "@shikijs/rehype";
import type { NextConfig } from "next";

import createMDX from "@next/mdx";

const shikiOptions: RehypeShikiOptions = {
  langs: [
    "html",
    "css",
    "javascript",
    "typescript",
    "tsx",
    "jsx",
    "mdx",
    "md",
    "yaml",
    "json",
    "jsonc",
    "shellscript",
  ],
  themes: { light: "github-light", dark: "github-dark" },
  inline: "tailing-curly-colon",
};

const nextConfig: NextConfig = {
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  reactCompiler: true,
  typedRoutes: true,
};

const withMDX = createMDX({
  options: {
    rehypePlugins: [["@shikijs/rehype", shikiOptions]],
    remarkPlugins: ["remark-gfm"],
  },
  extension: /\.(md|mdx)$/,
});

export default withMDX(nextConfig);
