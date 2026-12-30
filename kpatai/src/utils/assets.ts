const images = import.meta.glob<string>(
  '../assets/**/*.{png,jpg,jpeg,gif,webp,svg}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
)

// name tính từ src/assets
// Ví dụ: news/lap-trinh-web.jpg
export const getImageUrl = (name: string): string => {
  const normalizedName = name.replace(/^\/+/, '')

  const key = `../assets/${normalizedName}`
  const url = images[key]

  if (!url) {
    console.warn(`Không tìm thấy ảnh: src/assets/${normalizedName}`)
    return ''
  }

  return url
}