/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
    // remotePatterns: [
    //   {
    //     protocol: "https",
    //     hostname: "**",
    //   },
    // ],
  },
  compiler: {
    styledComponents: true,
    react: {
      throwIfNamespace: false,
    },
  },
};

export default nextConfig;
