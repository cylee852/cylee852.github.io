// import createMDX from "@next/mdx";
// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   pageExtensions: ["js", "jsx", "ts", "tsx", "md", "mdx"],
// };

// const withMDX = createMDX({
//   extension: /\.(md|mdx)$/,
// });

// export default withMDX(nextConfig);


import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const repo = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "";
const isGitHubPagesRoot = repo.endsWith(".github.io");

const basePath =
  process.env.NODE_ENV === "production" &&
  repo &&
  !isGitHubPagesRoot
    ? `/${repo}`
    : "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,

  basePath,

  images: {
    unoptimized: true,
  },

  pageExtensions: ["js", "jsx", "ts", "tsx", "md", "mdx"],
};

const withMDX = createMDX({
  extension: /\.(md|mdx)$/,
});

export default withMDX(nextConfig);