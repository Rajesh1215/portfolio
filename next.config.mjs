// Static export for GitHub Pages. The site is served from /portfolio on
// rajesh1215.github.io, so the deploy workflow sets NEXT_PUBLIC_BASE_PATH=/portfolio.
// Locally it is empty, so `npm run dev` works at http://localhost:3000.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
export default {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};
