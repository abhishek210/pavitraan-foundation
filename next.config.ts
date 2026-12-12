import type { NextConfig } from "next";

/** Main address. Other hostnames below forward here permanently (keeps Google ranking). */
const PRIMARY = "https://pavitraanfoundation.org";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@react-pdf/renderer", "pdfkit"],
  // pdfkit loads its built-in fonts (Helvetica) from separate files at runtime.
  // Vercel's file tracing can't see those dynamic requires, so include them explicitly.
  outputFileTracingIncludes: {
    "/api/pdf/**": ["./node_modules/pdfkit/js/standard-fonts/**", "./node_modules/pdfkit/js/data/**", "./public/logo-256.png"],
  },
  experimental: {
    serverActions: { bodySizeLimit: "10mb" },
  },
  async redirects() {
    // Only the exact old production address and www forward; preview deployments
    // (pavitraan-foundation-xxxx.vercel.app) are left alone.
    return ["pavitraan-foundation.vercel.app", "www.pavitraanfoundation.org"].map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination: `${PRIMARY}/:path*`,
      permanent: true,
    }));
  },
};

export default nextConfig;
