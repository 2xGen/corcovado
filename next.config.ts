import type { NextConfig } from 'next';

const config: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ['image/webp'],
    remotePatterns: [{
      protocol: 'https',
      hostname: 'media-cdn.tripadvisor.com',
      port: '',
      pathname: '/media/attractions-splice-spp-720x480/**',
      search: '',
    }],
  },
};

export default config;
