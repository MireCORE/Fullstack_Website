import { apiRequest } from "./client";

export const uploadApi = {
  profilePicture: (file) => {
    const body = new FormData();
    body.append("profilePicture", file);
    return apiRequest("/api/upload/profile-picture", { method: "POST", body });
  },
};
