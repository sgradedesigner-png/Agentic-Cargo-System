/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    typedRoutes: true
  },
  transpilePackages: [
    "@cargo-ai/config",
    "@cargo-ai/contracts",
    "@cargo-ai/db",
    "@cargo-ai/domain",
    "@cargo-ai/ai-assist",
    "@cargo-ai/ui"
  ]
};

export default nextConfig;
