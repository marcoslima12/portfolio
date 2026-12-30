/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/about", destination: "/#sobre", permanent: true },
      { source: "/contact", destination: "/#contato", permanent: true },
    ];
  },
};

export default nextConfig;
