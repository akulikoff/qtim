import type { Post } from '~/types/post';

const API_BASE = 'https://6082e3545dbd2c001757abf5.mockapi.io/qtim-test-work/posts';

export const usePosts = () => {
  //   const config = useRuntimeConfig();
  //   const API_BASE = config.public.apiBase;
  const fetchAllPosts = async (): Promise<Post[]> => {
    return await $fetch<Post[]>(API_BASE);
  };

  const fetchPostById = async (id: string): Promise<Post> => {
    return await $fetch<Post>(`${API_BASE}/${id}`);
  };

  return {
    fetchAllPosts,
    fetchPostById,
  };
};
