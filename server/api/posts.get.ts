import type { Post } from '~/types/post';

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const page = Number(query.page) || 1
  const limit = Number(query.limit) || 8

  try {
    // Получаем все посты с внешнего API
    const posts = await $fetch<Post[]>('https://6082e3545dbd2c001757abf5.mockapi.io/qtim-test-work/posts')

    // Вычисляем пагинацию
    const start = (page - 1) * limit
    const end = start + limit
    const paginatedPosts = posts.slice(start, end)

    return {
      posts: paginatedPosts,
      total: posts.length,
      page,
      limit,
      totalPages: Math.ceil(posts.length / limit)
    }
  } catch (error) {
    throw createError({
      statusCode: 500,
      message: 'Failed to fetch posts'
    })
  }
})
