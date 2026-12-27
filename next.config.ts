import type { NextConfig } from "next";
import { resumes } from "./src/content/resumes";

function framing(preview: boolean) {
  return [
    { key: "X-Frame-Options", value: preview ? "SAMEORIGIN" : "DENY" },
    {
      key: "Content-Security-Policy",
      value:
        "base-uri 'self'; object-src 'none'; frame-ancestors " +
        (preview ? "'self'" : "'none'") +
        "; form-action 'self'; font-src 'self'; img-src 'self' data: blob:",
    },
  ];
}

const config: NextConfig = {
  agentRules: false,
  experimental: { agentUpgrade: false },
  poweredByHeader: false,
  devIndicators: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          ...framing(false),
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      ...resumes.map(({ href }) => ({ source: href, headers: framing(true) })),
    ];
  },
};
export default config;
