const isStaticExport = process.env.NODE_ENV === "production";

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(isStaticExport && { output: "export", trailingSlash: true }),
  images: {
    unoptimized: true,
  },
  reactCompiler: true,
  compiler: {
    removeConsole: isStaticExport,
  },
};

export default nextConfig;
