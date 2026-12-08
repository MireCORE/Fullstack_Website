import { apiRequest } from "./client";

export const healthApi = {
  check: ({ signal } = {}) => apiRequest("/health", { auth: false, signal }),
};
