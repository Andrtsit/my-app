import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  experimental: {
    globalNotFound: true,
  },
  // Keep every public route prerendered; data is cached with `use cache`.
  cacheComponents: true,
  partialPrefetching: true,
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
