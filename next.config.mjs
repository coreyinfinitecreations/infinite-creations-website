/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: process.env.WORDPRESS_HOSTNAME
      ? [
          {
            protocol: "https",
            hostname: process.env.WORDPRESS_HOSTNAME,
            port: "",
            pathname: "/**",
          },
        ]
      : [],
  },
};

export default nextConfig;
