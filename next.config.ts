import type { NextConfig } from "next";

// Static export (2026-11-21): amanixlabs.com is served by a static-assets-only
// Cloudflare Worker (wrangler.jsonc) from out/, like nestmarks.com and goalzen.app.
const nextConfig: NextConfig = {
  output: "export",
};

export default nextConfig;
