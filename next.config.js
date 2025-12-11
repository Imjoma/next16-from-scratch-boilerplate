/**
 * Next.js configuration: allow external images from Google user content
 * Add other domains here if you host avatars elsewhere.
 */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Use remotePatterns to restrict remote image hosts and paths.
    // This is more secure than the legacy `domains` list.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
