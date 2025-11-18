<script setup lang="ts">
import type { Post } from '~/types/post'

const route = useRoute()
const id = String(route.params.id)

const { data: post } = await useAsyncData(
  `post-${id}`,
  () => $fetch<Post>(`https://6082e3545dbd2c001757abf5.mockapi.io/qtim-test-work/posts/${id}`)
)
</script>

<template>
  <div v-if="post" class="post-detail">
    <div class="post-header">
      <h1 class="post-title">{{ post.title }}</h1>
      <p v-if="post.description" class="post-intro">{{ post.description }}</p>
    </div>

    <div class="post-image-wrapper">
      <NuxtImg 
        :src="post.image" 
        :alt="post.title" 
        class="post-image"
        loading="lazy"
      />
    </div>

    <div class="post-content">
      <h2 class="section-title">About</h2>
      <div class="post-body">
        {{ post.description }}
      </div>
    </div>
  </div>
</template>

<style scoped>
.post-detail {
  max-width: 1216px;
  margin: 0 auto;
  padding: 60px 20px;
}

.post-header {
  max-width: 800px;
  margin-bottom: 60px;
}

.post-title {
  font-size: 48px;
  font-weight: 400;
  line-height: 1.2;
  color: #111111;
  margin: 0 0 24px 0;
}

.post-intro {
  font-size: 18px;
  font-weight: 400;
  line-height: 1.6;
  color: #111111;
  opacity: 0.8;
  margin: 0;
}

.post-image-wrapper {
  width: 100%;
  max-width: 1216px;
  margin: 0 auto 80px;
}

.post-image {
  width: 100%;
  height: auto;
  display: block;
}

.post-content {
  max-width: 800px;
}

.section-title {
  font-size: 16px;
  font-weight: 400;
  color: #111111;
  opacity: 0.6;
  margin: 0 0 24px 0;
}

.post-body {
  font-size: 18px;
  font-weight: 400;
  line-height: 1.7;
  color: #111111;
  white-space: pre-wrap;
}

@media (max-width: 768px) {
  .post-detail {
    padding: 40px 20px;
  }

  .post-title {
    font-size: 32px;
    margin-bottom: 16px;
  }

  .post-intro {
    font-size: 16px;
  }

  .post-image-wrapper {
    margin-bottom: 60px;
  }

  .post-body {
    font-size: 16px;
  }
}
</style>