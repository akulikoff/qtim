<script setup lang="ts">
import type { Post } from '~/types/post';

const props = defineProps<{
  post: Post;
}>();
</script>

<template>
  <NuxtLink
    :to="`/post/${props.post.id}`"
    class="post-card"
  >
    <div class="post-image">
      <NuxtImg
        :src="props.post.image"
        :alt="props.post.title"
      />  
    </div>
    <div class="post-content">
      <h2 class="post-title">{{ props.post.title }}</h2>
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
  background-color: #f5f5f5;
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
  line-clamp: 3;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.post-link {
  color: #c9a8f3;
  font-size: 16px;
  font-weight: 400;
  opacity: 0;
  transition: opacity 0.2s;
}

.post-card:hover .post-link {
  opacity: 1;
}
</style>
