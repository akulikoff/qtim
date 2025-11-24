export interface Post {
  id: string | number;
  createdAt: string;
  title: string;
  preview: string;
  image: string;
  description: string;
  operationName?: string;
  variables?: Record<string, unknown>;
  query?: string;
}
