// the list of required environment variables
["NEXT_PUBLIC_WEBSITE_URL"].forEach((v) => {
  if (!process.env[v]) {
    throw new Error(`${v} environment variable is missing`);
  }
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",

  async rewrites() {
    if (!!process.env.NEXT_PUBLIC_API_URL) {
      return [
        {
          source: "/api/:path*",
          destination: `${process.env.NEXT_PUBLIC_API_URL}/:path*`,
        },
      ];
    } else {
      return [];
    }
  },
  async headers() {
    if (process.env.NODE_ENV !== "production") return [];

    return [
      {
        // pages
        source: "/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "private, no-cache, max-age=0, must-revalidate",
          },
        ],
      },

      {
        // images
        source: "/:path*\\.(svg|jpg|jpeg|png|gif|webp|avif|ico|bmp|tiff|ico)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=14400", // 1 week, 4h for swr
          },
        ],
      },

      {
        // basic static files
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable", // 1 year
          },
        ],
      },
    ];
  },
};

export default nextConfig;
