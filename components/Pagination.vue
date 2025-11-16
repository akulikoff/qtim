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
</script>

<template>
  <div class="pagination">
    <button
      :disabled="currentPage === 1"
      @click="changePage(currentPage - 1)"
      class="pagination-btn"
    >
      Назад
    </button>

    <div class="pagination-pages">
      <button
        v-for="p in totalPages"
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
    >
      Вперёд
    </button>
  </div>
</template>

<style scoped>
.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
}

.pagination-btn {
  padding: 8px 16px;
  border: 1px solid #E5E5E5;
  background: white;
  cursor: pointer;
  border-radius: 4px;
}

.pagination-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.pagination-pages {
  display: flex;
  gap: 8px;
}

.pagination-page-btn {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #E5E5E5;
  background: white;
  cursor: pointer;
  border-radius: 4px;
}

.pagination-page-btn.active {
  background: #007BFF;
  color: white;
  border-color: #007BFF;
}
</style>