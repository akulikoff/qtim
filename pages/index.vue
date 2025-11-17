<template>
  <div class="blog-page">

    <!-- Posts Grid -->
    <div v-if="status === 'pending'">Загрузка...</div>
    <div v-else-if="status === 'error'">Ошибка: {{ error }} </div>
    <section 
    v-else
    class="posts-grid">
      <BlogPostCard
        v-for="post in paginatedPosts"
        :key="post.id"
        :post="post"
      />
    </section>

    <!-- Pagination -->
     <div class="pagination">
    <Pagination
      :current-page="page"
      :total-pages="totalPages"
      @page-change="page = $event"
    />
  </div>
  </div>
</template>

<script setup lang="ts">
import { usePosts } from '~/composables/usePosts'
const page = ref(1)
const limit = 8 // макет показывает 8 статей на странице
const { fetchAllPosts } = usePosts()
const { data: allPosts, status, refresh, error } =  useLazyAsyncData('posts', () =>
  fetchAllPosts())

const paginatedPosts = computed(() => {
  if (!allPosts.value) return []
  const start = (page.value - 1) * limit
  return allPosts.value.slice(start, start + limit)
})

const totalPages = computed(() => {
  return allPosts.value ? Math.ceil(allPosts.value.length / limit) : 0
})
</script>

<style scoped>
.blog-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.hero {
  text-align: center;
  margin-bottom: 60px;
}

.hero-title {
  font-size: 48px;
  font-weight: 700;
  color: #111;
  margin-bottom: 16px;
}

.hero-subtitle {
  font-size: 20px;
  color: #111;
  opacity: 0.8;
}

.posts-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  justify-items: center;
  gap: 40px;
  margin-bottom: 60px;
}
.pagination {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 8px; /* как в макете */
}

@media (max-width: 1200px) {
  .posts-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 968px) {
  .posts-grid {
    grid-template-columns: repeat(2, 1fr);
    
  }
}

@media (max-width: 768px) {
  .hero-title { font-size: 32px; }
  .hero-subtitle { font-size: 18px; }
  .posts-grid {
    grid-template-columns: 1fr;
    gap: 30px;
  }
}
</style>