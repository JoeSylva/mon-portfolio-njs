/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },

  // Empêche les erreurs de fonts de casser le build
  logging: {
    fetches: {
      fullUrl: false,
    },
  },
};

export default nextConfig;
