import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
      },
      // ARKET (H&M Group — Storyblok CDN)
      {
        protocol: 'https',
        hostname: 'media.arket.com',
        pathname: '/assets/**',
      },
      // COS (H&M Group — Storyblok CDN)
      {
        protocol: 'https',
        hostname: 'media.cos.com',
        pathname: '/assets/**',
      },
      // & Other Stories (H&M Group — Storyblok CDN)
      {
        protocol: 'https',
        hostname: 'media.stories.com',
        pathname: '/assets/**',
      },
      // Mango
      {
        protocol: 'https',
        hostname: 'shop.mango.com',
        pathname: '/assets/rcs/pics/**',
      },
      // A.P.C. (Shopify CDN)
      {
        protocol: 'https',
        hostname: 'www.apc-us.com',
        pathname: '/cdn/shop/files/**',
      },
    ],
  },
}

export default nextConfig
