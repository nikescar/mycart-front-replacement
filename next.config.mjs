/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  async redirects() {
    return [
      {
        source: "/dashboard",
        destination: "/dashboard/default",
        permanent: false,
      },
    ];
  },
  async rewrites() {
    const apiBase = process.env.MYCART_API_URL ?? "http://localhost:8080";
    return [
      { source: "/api/:path*", destination: `${apiBase}/api/:path*` },
      { source: "/uploads/:path*", destination: `${apiBase}/uploads/:path*` },
      { source: "/cart/payment", destination: `${apiBase}/cart/payment` },
      { source: "/cart/payment/:path*", destination: `${apiBase}/cart/payment/:path*` },
    ];
  },
};

export default nextConfig;
