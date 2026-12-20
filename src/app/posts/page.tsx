import { type Metadata } from 'next'

import { Card } from '@/components/Card'
import { PostThumbnail } from '@/components/PostThumbnail'
import { SimpleLayout } from '@/components/SimpleLayout'
import { type PostWithSlug, getAllPosts, getPostCta } from '@/lib/posts'
import { formatDate } from '@/lib/formatDate'
import { createPageMetadata } from '@/lib/metadata'

function Post({ post }: { post: PostWithSlug }) {
  return (
    <article className="md:grid md:grid-cols-4 md:items-baseline">
      <Card className="md:col-span-3">
        <div className="flex w-full items-center justify-between gap-6">
          <div className="flex min-w-0 flex-1 flex-col items-start">
            <Card.Title href={`/posts/${post.slug}`}>{post.title}</Card.Title>
            <Card.Eyebrow
              as="time"
              dateTime={post.date}
              className="md:hidden"
              decorate
            >
              {formatDate(post.date)}
            </Card.Eyebrow>
            <Card.Description>{post.description}</Card.Description>
            <Card.Cta>{getPostCta(post)}</Card.Cta>
          </div>
          {post.thumbnail && (
            <PostThumbnail
              src={post.thumbnail}
              alt=""
              isVideo={post.type === 'video'}
              duration={post.duration}
              compactOnDesktop
            />
          )}
        </div>
      </Card>
      <Card.Eyebrow
        as="time"
        dateTime={post.date}
        className="mt-1 max-md:hidden"
      >
        {formatDate(post.date)}
      </Card.Eyebrow>
    </article>
  )
}

export const metadata: Metadata = createPageMetadata({
  path: '/posts',
  title: 'Posts',
  description:
    'My articles and videos on AI agents, software engineering, coding workflows, and productivity.',
})

export default async function PostsIndex() {
  let posts = await getAllPosts()

  return (
    <SimpleLayout
      title="Posts on software, AI, and productivity."
      intro="My articles and videos in reverse chronological order:"
    >
      <div className="md:border-l md:border-zinc-100 md:pl-6 md:dark:border-zinc-700/40">
        <div className="flex max-w-3xl flex-col space-y-16">
          {posts.map((post) => (
            <Post key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </SimpleLayout>
  )
}
