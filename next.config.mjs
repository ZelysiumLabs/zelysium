/** @type {import('next').NextConfig} */
const config = {
  output: "export",
  outputFileTracingExcludes: {
    "/*": ["./target/**/*", "./protocol/**/*", "./clients/**/*", "./public/downloads/**/*"],
  },
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  devIndicators: false,
};
export default config;
