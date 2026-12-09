import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // On exFAT (local SSD) Turbopack's SQLite cache breaks — redirect build output to /tmp.
  // On Vercel the filesystem is fine, so use the default .next directory.
  distDir: process.env.VERCEL ? ".next" : "/tmp/traderar-next",
};

export default nextConfig;
