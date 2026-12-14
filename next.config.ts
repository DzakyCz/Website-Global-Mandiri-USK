import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    inlineCss: true,
  },
  images: {
    // 70 dan 85 dipakai eksplisit di komponen; 75 adalah default next/image
    // untuk <Image> yang tidak menyetel quality.
    qualities: [70, 75, 85],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384, 480],
    localPatterns: [
      {
        pathname: '/Images/**',
        search: '',
      },
      {
        pathname: '/Images/rizal.png',
        search: '?v=2',
      },
      {
        pathname: '/Images/syaifullah.png',
        search: '?v=2',
      },
      {
        pathname: '/Images/Logo.png',
        search: '?v=2',
      },
    ],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'brawijayamultiusaha.co.id',
        pathname: '/img/**',
      },
      {
        protocol: 'https',
        hostname: 'api.apps.bmuconnect.id',
        pathname: '/image/publication/**',
      },
    ],
  },
};

export default nextConfig;
