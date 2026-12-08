export const queryKeys = {
  auth: {
    profile: ["auth", "profile"],
  },
  categories: {
    all: ["categories"],
    list: ["categories", "list"],
  },
  finance: {
    all: ["finance"],
    summary: (userId, month) => ["finance", "summary", userId, month],
    history: (userId, anchorMonth, monthCount = 6) => ["finance", "history", userId, anchorMonth, monthCount],
    transactions: (userId, params) => ["finance", "transactions", userId, params],
    adminOverview: (userId) => ["finance", "admin", "overview", userId],
  },
};
