/** @type {import('next').NextConfig} */
const nextConfig = {
  // three ships ESM; transpiling keeps the app-router bundler happy and tree-shakable.
  transpilePackages: ["three"],
};

export default nextConfig;
