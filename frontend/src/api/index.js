// Import { api } from "@/api" anywhere in the client:
//   api.auth.login(...), api.transactions.list(...), api.admin.overview() ...
import { authApi } from "./auth.api";
import { categoriesApi } from "./categories.api";
import { transactionsApi } from "./transactions.api";
import { adminApi } from "./admin.api";
import { uploadApi } from "./upload.api";
import { healthApi } from "./health.api";

export { ApiError, apiRequest, setUnauthorizedHandler } from "./client";

export const api = {
  auth: authApi,
  categories: categoriesApi,
  transactions: transactionsApi,
  admin: adminApi,
  uploads: uploadApi,
  health: healthApi,
};
