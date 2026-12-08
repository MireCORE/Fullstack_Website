import { apiRequest } from "./client";

export const categoriesApi = {
  list: ({ signal } = {}) => apiRequest("/api/categories", { signal }),
};
