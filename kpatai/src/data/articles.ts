import negativeSpace from '@/html/negative-space.html?raw'
import hashtag from '@/html/hashtag.html?raw'
import richCards from '@/html/rich-cards.html?raw'
import { getImageUrl } from '@/utils/assets'

const withImages = (html: string) =>
  html.replace(/src="\/assets\/([^"]+)"/g, (_, name: string) => `src="${getImageUrl(name)}"`)

export interface Article {
  html: string
  toc: { id: string; label: string }[]
}

// Mục lục được lấy tự động từ các thẻ <h3 id="..."> trong bài
const createArticle = (html: string): Article => ({
  html: withImages(html),
  toc: Array.from(html.matchAll(/<h3 id="([^"]+)">([^<]+)<\/h3>/g), (m) => ({ id: m[1]!, label: m[2]! }))
})

export const articles: Record<string, Article> = {
  'negative-space': createArticle(negativeSpace),
  hashtag: createArticle(hashtag),
  'rich-cards': createArticle(richCards)
}