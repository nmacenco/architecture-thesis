import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");
const nextConfig: NextConfig = {
  // Keep the loopback alias usable when the dev server advertises localhost.
  allowedDevOrigins: ["127.0.0.1"],
};

export default withNextIntl(nextConfig);
