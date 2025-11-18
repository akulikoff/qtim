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
  <NuxtLink :to="`/post/${post.id}`" class="post-card">
    <div class="post-image">
      <NuxtImg 
        :src="post.image" 
        :alt="post.title"
        loading="lazy"
      />
    </div>
    <div class="post-content">
      <h2 class="post-title">{{ post.title }}</h2>
      <span class="post-link">Read more</span>
    </div>
  </NuxtLink>
</template>

<style scoped>
.post-card {
  display: flex;
  flex-direction: column;
  text-decoration: none;
  color: #111111;
  transition: transform 0.2s;
}

.post-card:hover {
  transform: translateY(-4px);
}

.post-image {
  width: 280px;
  height: 280px;
  overflow: hidden;
  margin-bottom: 20px;
  background-color: #F5F5F5;
}

.post-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.post-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.post-title {
  font-size: 18px;
  font-weight: 400;
  line-height: 1.4;
  color: #111111;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.post-link {
  color: #C9A8F3;
  font-size: 16px;
  font-weight: 400;
  opacity: 0;
  transition: opacity 0.2s;
}

.post-card:hover .post-link {
  opacity: 1;
}
</style>