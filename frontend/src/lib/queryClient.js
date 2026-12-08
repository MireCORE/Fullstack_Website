import { QueryClient } from "@tanstack/react-query";

const shouldRetryQuery = (failureCount, error) => {
  const status = Number(error?.status || 0);
  // Never retry validation, authentication, authorization or missing-resource errors.
  if (status >= 400 && status < 500) return false;
  return failureCount < 1;
};

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      gcTime: 5 * 60_000,
      retry: shouldRetryQuery,
      refetchOnWindowFocus: true,
      refetchOnReconnect: true,
    },
    mutations: { retry: false },
  },
});
