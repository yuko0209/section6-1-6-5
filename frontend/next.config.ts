import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // リポジトリ直下にも package-lock.json があるため、
    // ワークスペースルートをこのディレクトリに固定する
    root: __dirname,
  },
};

export default nextConfig;
