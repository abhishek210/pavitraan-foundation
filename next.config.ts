import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@react-pdf/renderer", "pdfkit"],
  // pdfkit loads its built-in fonts (Helvetica) from separate files at runtime.
  // Vercel's file tracing can't see those dynamic requires, so include them explicitly.
  outputFileTracingIncludes: {
    "/api/pdf/**": ["./node_modules/pdfkit/js/standard-fonts/**", "./node_modules/pdfkit/js/data/**"],
  },
  experimental: {
    serverActions: { bodySizeLimit: "10mb" },
  },
};

export default nextConfig;
