<script setup lang="ts">
import { usePosts } from '~/composables/usePosts'


const route = useRoute()
const id = route.params.id as string
const { fetchPostById } = usePosts()
const { data: post } = await useLazyAsyncData(`post-${id}`, () =>
 fetchPostById(id)
)

if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Статья не найдена' })
}

const formattedDate = computed(() => {
  if (!post.value?.createdAt) {
    return ''
  }
  const date = new Date(post.value.createdAt)
  return date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
})
</script>

<template>
  <div class="post-detail container">
    <NuxtLink to="/" class="back-link">← Назад к блогу</NuxtLink>
    <time class="post-date">{{ formattedDate }}</time>
    <h1 class="post-title">{{ post?.title }}</h1>
    <div class="post-body">{{ post?.description }}</div>
  </div>
</template>

<style scoped>
.container {
  max-width: 768px;
  margin: 0 auto;
  padding: 0 20px;
}

.back-link {
  color: #007BFF;
  text-decoration: none;
  display: inline-block;
  margin-bottom: 24px;
}

.post-date {
  color: #111;
  opacity: 0.6;
  font-size: 14px;
  margin-bottom: 8px;
  display: block;
}

.post-title {
  font-size: 32px;
  font-weight: 700;
  margin: 16px 0;
  color: #111;
}

.post-body {
  color: #111;
  line-height: 1.7;
  white-space: pre-wrap;
}
</style>