import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { api } from "@/api";
import { queryKeys } from "@/lib/queryKeys";
import { useAuth } from "@/auth/useAuth";

// Keys include the user id, so two accounts on one browser never share cached data.

export function useMonthlySummary(month) {
  const { user } = useAuth();
  return useQuery({
    queryKey: queryKeys.finance.summary(user._id, month),
    queryFn: ({ signal }) => api.transactions.monthlySummary(month, { signal }),
    // Switching month keeps the previous numbers on screen instead of flashing a skeleton.
    placeholderData: keepPreviousData,
  });
}

export function useMonthlyHistory(month, count = 6) {
  const { user } = useAuth();
  return useQuery({
    queryKey: queryKeys.finance.history(user._id, month, count),
    queryFn: ({ signal }) => api.transactions.monthlyHistory(month, count, { signal }),
    placeholderData: keepPreviousData,
  });
}

export function useTransactions(params, { keepPrevious = false } = {}) {
  const { user } = useAuth();
  return useQuery({
    queryKey: queryKeys.finance.transactions(user._id, params),
    queryFn: ({ signal }) => api.transactions.list(params, { signal }),
    placeholderData: keepPrevious ? keepPreviousData : undefined,
  });
}

export function useAdminOverview() {
  const { user } = useAuth();
  return useQuery({
    queryKey: queryKeys.finance.adminOverview(user._id),
    queryFn: ({ signal }) => api.admin.overview({ signal }),
    enabled: user?.role === "admin",
  });
}
