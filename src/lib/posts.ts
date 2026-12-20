import glob from 'fast-glob'

export type PostType = 'article' | 'video'

export interface Post {
  title: string
  description: string
  seoDescription?: string
  author: string
  date: string
  type?: PostType
  thumbnail?: string
  duration?: string
}

export interface PostWithSlug extends Post {
  slug: string
}

export function getPostCta(post: Pick<Post, 'type'>) {
  return post.type === 'video' ? 'Watch video' : 'Read article'
}

async function importPost(postFilename: string): Promise<PostWithSlug> {
  let { post } = (await import(`../app/posts/${postFilename}`)) as {
    default: React.ComponentType
    post: Post
  }

  return {
    slug: postFilename.replace(/(\/page)?\.mdx$/, ''),
    ...post,
  }
}

export async function getAllPosts() {
  let postFilenames = await glob('*/page.mdx', {
    cwd: './src/app/posts',
  })

  let posts = await Promise.all(postFilenames.map(importPost))

  return posts.sort((a, z) => +new Date(z.date) - +new Date(a.date))
}
