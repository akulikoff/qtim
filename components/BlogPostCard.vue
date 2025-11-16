<script setup lang="ts">
import type { Post } from '~/types/post'

const props = defineProps<{
  post: Post
}>()

// Форматирование даты (mock API возвращает ISO строку)
const formattedDate = computed(() => {
  const date = new Date(props.post.createdAt)
  return date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
})
</script>

<template>
  <article class="post-card">
    <time class="post-date">{{ formattedDate }}</time>
    <h2 class="post-title">{{ post.title }}</h2>
    <p class="post-excerpt">{{ post.description.substring(0, 150) }}...</p>
    <NuxtLink :to="`/post/${post.id}`" class="post-link">Читать</NuxtLink>
  </article>
</template>

<style scoped>
.post-card {
  padding: 24px;
  border: 1px solid #E5E5E5;
  border-radius: 8px;
  background: #FFFFFF;
  display: block;
}

.post-date {
  color: #111;
  opacity: 0.6;
  font-size: 14px;
  margin-bottom: 8px;
  display: block;
}

.post-title {
  font-size: 24px;
  font-weight: 700;
  margin: 8px 0 12px 0;
  color: #111;
  line-height: 1.3;
}

.post-excerpt {
  color: #111;
  opacity: 0.8;
  font-size: 16px;
  margin: 12px 0 16px 0;
  line-height: 1.6;
}

.post-link {
  color: #007BFF;
  font-weight: 600;
  text-decoration: none;
  display: inline-block;
  transition: color 0.3s ease;
}

.post-link:hover {
  color: #0056b3;
}
</style>