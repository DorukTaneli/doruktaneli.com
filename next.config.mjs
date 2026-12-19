import nextMDX from '@next/mdx'

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'mdx'],
  outputFileTracingIncludes: {
    '/posts/*': ['./src/app/posts/**/*.mdx'],
  },
  async redirects() {
    return [
      {
        source: '/articles',
        destination: '/posts',
        permanent: true,
      },
      {
        source: '/articles/:slug*',
        destination: '/posts/:slug*',
        permanent: true,
      },
    ]
  },
  async rewrites() {
    return [
      {
        source: '/u/s.js',
        destination: 'https://stats.doruktaneli.com/script.js',
      },
      {
        source: '/u/api/send',
        destination: 'https://stats.doruktaneli.com/api/send',
      },
    ]
  },
}

const withMDX = nextMDX({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: ['remark-gfm'],
    rehypePlugins: ['@mapbox/rehype-prism'],
  },
})

export default withMDX(nextConfig)
