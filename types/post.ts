export interface Post {
  id: string
  createdAt: string
  title: string
  preview: string
  image: string
  description: string
  operationName?: string
  variables?: any
  query?: string

}