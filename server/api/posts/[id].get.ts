export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')

  try {
    const post = await $fetch(`https://6082e3545dbd2c001757abf5.mockapi.io/qtim-test-work/posts/${id}`)
    return post
  } catch (error) {
    throw createError({
      statusCode: 404,
      message: 'Post not found'
    })
  }
})
