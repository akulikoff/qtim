<template>
  <div class="pagination">
    <button
      :disabled="currentPage === 1"
      @click="changePage(currentPage - 1)"
      class="pagination-btn"
      aria-label="Предыдущая страница"
    >
      <svg class="arrow-icon" viewBox="0 0 24 24" width="16" height="16">
        <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" fill="currentColor" />
      </svg>
    </button>

    <div class="pagination-pages">
      <button
        v-for="p in visiblePages"
        :key="p"
        @click="changePage(p)"
        :class="{ active: p === currentPage }"
        class="pagination-page-btn"
      >
        {{ p }}
      </button>
    </div>

    <button
      :disabled="currentPage === totalPages"
      @click="changePage(currentPage + 1)"
      class="pagination-btn"
      aria-label="Следующая страница"
    >
      <svg class="arrow-icon" viewBox="0 0 24 24" width="16" height="16">
        <path d="M8.59 16.59L10 18l6-6-6-6-1.41 1.41L13.17 12z" fill="currentColor" />
      </svg>
    </button>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  currentPage: number
  totalPages: number
}>()

const emit = defineEmits<{
  (e: 'page-change', page: number): void
}>()

function changePage(page: number) {
  if (page >= 1 && page <= props.totalPages) {
    emit('page-change', page)
  }
}

const visiblePages = computed(() => {
  const delta = 2; 
  const totalVisible = delta * 2; 
  if (props.totalPages <= totalVisible) {
    return Array.from({ length: props.totalPages }, (_, i) => i + 1);
  }

  let start = Math.max(1, props.currentPage - delta);
  let end = Math.min(props.totalPages, start + totalVisible - 1);

  if (end - start + 1 < totalVisible) {
    start = Math.max(1, end - totalVisible + 1);
  }

  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
});
</script>

<style scoped>
.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px; /* как в макете */
}

.pagination-btn {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  border: 1px solid #E5E5E5;
  background: #FFFFFF;
  color: #111111;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.pagination-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.arrow-icon {
  pointer-events: none; /* чтобы иконка не мешала клику */
}

.pagination-pages {
  display: flex;
  gap: 8px;
}

.pagination-page-btn {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  border: none;
  background: #F3F3F3;
  color: #111111;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Inter', sans-serif;
  font-size: 16px;
  font-weight: 500;
}

.pagination-page-btn.active {
  background: #101010; /* как в макете */
  color: white;
  border-color: #101010;
}

.pagination-page-btn:hover:not(.active) {
  background-color: #F5F5F5;
}

/* Адаптив */
@media (max-width: 768px) {
  .pagination {
    gap: 6px;
  }

  .pagination-btn,
  .pagination-page-btn {
    width: 36px;
    height: 36px;
  }

  .pagination-page-btn {
    font-size: 14px;
  }
}
</style>