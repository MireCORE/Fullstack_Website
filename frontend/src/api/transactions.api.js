import { apiRequest, jsonBody } from "./client";
import { addMonths } from "@/lib/format";

const toQueryString = (params = {}) => {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") query.set(key, String(value));
  });
  return query.size ? `?${query}` : "";
};

export const transactionsApi = {
  list: (params, { signal } = {}) => apiRequest(`/api/transactions${toQueryString(params)}`, { signal }),
  create: (body) => apiRequest("/api/transactions", { method: "POST", body: jsonBody(body) }),
  update: (id, body) => apiRequest(`/api/transactions/${encodeURIComponent(id)}`, { method: "PUT", body: jsonBody(body) }),
  remove: (id) => apiRequest(`/api/transactions/${encodeURIComponent(id)}`, { method: "DELETE" }),
  monthlySummary: (month, { signal } = {}) =>
    apiRequest(`/api/transactions/monthly-summary${toQueryString({ month })}`, { signal }),

  // Income/expense totals for the `count` months ending at `anchorMonth`.
  // When the backend gets a dedicated history endpoint, only this function changes.
  async monthlyHistory(anchorMonth, count = 6, { signal } = {}) {
    const months = Array.from({ length: count }, (_, index) => addMonths(anchorMonth, index - (count - 1)));
    const responses = await Promise.all(months.map((month) => transactionsApi.monthlySummary(month, { signal })));
    return responses.map((response, index) => ({
      month: months[index],
      label: new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" }).format(new Date(`${months[index]}-01T00:00:00Z`)),
      income: Number(response.data?.totalIncome || 0),
      expenses: Number(response.data?.totalExpenses || 0),
    }));
  },
};
