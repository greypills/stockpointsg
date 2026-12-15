import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/partners", destination: "/#who-we-serve", permanent: true },
      { source: "/customers", destination: "/#who-we-serve", permanent: true },
      { source: "/suppliers", destination: "/#contact", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
    ];
  },
};

export default nextConfig;
