import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/api";
import { queryKeys } from "@/lib/queryKeys";

const refreshFinanceData = (queryClient) => queryClient.invalidateQueries({ queryKey: queryKeys.finance.all });

export function useSaveTransaction() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }) => (id ? api.transactions.update(id, payload) : api.transactions.create(payload)),
    onSuccess: () => refreshFinanceData(queryClient),
  });
}

export function useDeleteTransaction() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (transactionId) => api.transactions.remove(transactionId),
    onSuccess: () => refreshFinanceData(queryClient),
  });
}

export function useUploadProfilePicture() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (file) => api.uploads.profilePicture(file),
    onSuccess: (response) => {
      const profilePictureUrl = response.data?.profilePictureUrl;
      if (!profilePictureUrl) return;
      queryClient.setQueryData(queryKeys.auth.profile, (current) => {
        if (!current?.data?.user) return current;
        return { ...current, data: { ...current.data, user: { ...current.data.user, profilePictureUrl } } };
      });
    },
  });
}
