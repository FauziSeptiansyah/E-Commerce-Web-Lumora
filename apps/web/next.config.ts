import type { NextConfig } from "next";
import { networkInterfaces } from "node:os";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

// Without this, `next dev` blocks its scripts when opened via an IP address (e.g. from a phone),
// leaving pages that render but do not respond to hover or clicks.
const localAddresses = Object.values(networkInterfaces())
  .flatMap((list) => list ?? [])
  .filter((net) => net.family === "IPv4")
  .map((net) => net.address);

const nextConfig: NextConfig = {
  allowedDevOrigins: localAddresses,
  agentRules: false,
  experimental: { agentUpgrade: false },
  transpilePackages: ["@lumora/ui", "@lumora/types"],
  images: { formats: ["image/avif", "image/webp"] },
};

export default withNextIntl(nextConfig);
