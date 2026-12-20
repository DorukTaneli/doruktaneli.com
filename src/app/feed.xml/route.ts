import assert from 'assert'
import * as cheerio from 'cheerio'
import { Feed } from 'feed'

const legacyArticleIds = new Set(['ego', 'ic-vs-em', 'llms-and-children'])

export async function GET(req: Request) {
  let siteUrl = process.env.NEXT_PUBLIC_SITE_URL

  if (!siteUrl) {
    throw Error('Missing NEXT_PUBLIC_SITE_URL environment variable')
  }

  let author = {
    name: 'Doruk Taneli',
    email: 'doruktaneli@gmail.com',
  }

  let feed = new Feed({
    title: author.name,
    description:
      'My articles and videos on AI agents, software engineering, coding workflows, and productivity.',
    author,
    id: siteUrl,
    link: siteUrl,
    image: `${siteUrl}/favicon.ico`,
    favicon: `${siteUrl}/favicon.ico`,
    copyright: `All rights reserved ${new Date().getFullYear()}`,
    feedLinks: {
      rss2: `${siteUrl}/feed.xml`,
    },
  })

  let postIds = require
    .context('../posts', true, /\/page\.mdx$/)
    .keys()
    .filter((key) => key.startsWith('./'))
    .map((key) => key.slice(2).replace(/\/page\.mdx$/, ''))

  for (let id of postIds) {
    let url = String(new URL(`/posts/${id}`, req.url))
    let html = await (await fetch(url)).text()
    let $ = cheerio.load(html)

    let publicUrl = `${siteUrl}/posts/${id}`
    let itemId = legacyArticleIds.has(id)
      ? `${siteUrl}/articles/${id}`
      : publicUrl
    let article = $('article').first()
    let title = article.find('h1').first().text()
    let date = article.find('time').first().attr('datetime')
    let contentEl = article.find('[data-mdx-content]').first()

    for (let attr of ['src', 'href', 'poster'] as const) {
      contentEl.find(`[${attr}]`).each((_, el) => {
        let val = $(el).attr(attr)
        if (val && val.startsWith('/') && !val.startsWith('//')) {
          $(el).attr(attr, new URL(val, siteUrl).href)
        }
      })
    }

    let content = contentEl.html()

    assert(typeof title === 'string')
    assert(typeof date === 'string')
    assert(typeof content === 'string')

    feed.addItem({
      title,
      id: itemId,
      link: publicUrl,
      content,
      author: [author],
      contributor: [author],
      date: new Date(date),
    })
  }

  return new Response(feed.rss2(), {
    status: 200,
    headers: {
      'content-type': 'application/xml',
      'cache-control': 's-maxage=31556952',
    },
  })
}
