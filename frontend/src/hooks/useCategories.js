import { useQuery } from "@tanstack/react-query";
import { api } from "@/api";
import { FALLBACK_CATEGORIES } from "@/config/categories";
import { queryKeys } from "@/lib/queryKeys";
import { useAuth } from "@/auth/useAuth";

export function useCategories() {
  const { isAuthenticated } = useAuth();
  const query = useQuery({
    queryKey: queryKeys.categories.list,
    queryFn: ({ signal }) => api.categories.list({ signal }),
    enabled: isAuthenticated,
    staleTime: 10 * 60_000,
  });
  return query.data?.data?.categories || FALLBACK_CATEGORIES;
}
