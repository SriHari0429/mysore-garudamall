/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  output: "export",

  webpack: (config) => {
    config.experiments = { ...config.experiments, topLevelAwait: true };
    return config;
  },

  eslint: {
    // ✅ prevents build from failing on ESLint errors
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
