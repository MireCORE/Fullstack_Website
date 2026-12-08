import { apiRequest } from "./client";

export const adminApi = {
  overview: ({ signal } = {}) => apiRequest("/api/admin/overview", { signal }),
};
