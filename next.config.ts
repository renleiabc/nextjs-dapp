import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

import util from '@/plugins/utils';

console.log(util.baseUrl());
const withNextIntl = createNextIntlPlugin();
const isProd = process.env.NODE_ENV === 'production'; // 判断是否是生产环境
console.log('🚀 ~ isProd:', isProd);
const nextConfig: NextConfig = {
  /* config options here */
  compiler: {
    removeConsole: isProd
    // removeConsole: { exclude: ['error', 'warn'] }  // 如果你想保留 error 和 warn
  },
  reactStrictMode: false,
  compress: true,
  output: 'standalone',
  /*  experimental: {
    optimizeCss: true
  }, */
  // outputFileTracing: true,
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: util.baseUrl() + '/:path*'
      },
      {
        source: '/images/:path*',
        destination: 'https://external-cdn.com/images/:path*'
      }
    ];
  }
};

export default withNextIntl(nextConfig);
