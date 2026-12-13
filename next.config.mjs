/** @type {import('next').NextConfig} */
const nextConfig = {
  redirects: async () => [{ source: "/demo", destination: "/signup", permanent: false }],
};

export default nextConfig;
