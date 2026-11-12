import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n.ts");

const nextConfig: NextConfig = {
  devIndicators: false, // Tắt dev indicator (chấm đen Next.js góc trái dưới màn hình trong môi trường dev)
  poweredByHeader: false, // Security: Tắt header X-Powered-By
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    qualities: [75, 90],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // 301 Redirect www -> non-www
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.sohoresidencehotel.vn",
          },
        ],
        destination: "https://sohoresidencehotel.vn/:path*",
        permanent: true,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
