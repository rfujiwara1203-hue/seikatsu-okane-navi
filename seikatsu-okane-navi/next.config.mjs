/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  async rewrites() {
    return {
      // トップは静的な index.html を / でそのまま返す（meta refresh の空ページにしない）
      beforeFiles: [{ source: '/', destination: '/index.html' }],
    }
  },
  async redirects() {
    return [{ source: '/index.html', destination: '/', permanent: true }]
  },
  experimental: {
    optimizeCss: false,
  },
}

export default nextConfig
