import type { NextConfig } from "next";

const config: NextConfig = {
  reactStrictMode: true,
  // Transpile workspace packages
  transpilePackages: ["@terrama/ui", "@terrama/domain", "@terrama/auth"],
};

export default config;
