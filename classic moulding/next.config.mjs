const staticExport = process.env.NEXT_STATIC_EXPORT === 'true';

/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? '',
  output: staticExport ? 'export' : undefined,
  trailingSlash: staticExport,
};

export default nextConfig;
