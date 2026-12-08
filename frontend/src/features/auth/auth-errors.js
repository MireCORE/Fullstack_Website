export function getAuthErrorMessage(error) {
  if (error?.status === 401) return "Invalid email or password.";
  if (error?.status === 429) return "Too many attempts. Please wait a few minutes and try again.";
  return error?.message || "We couldn't complete that request. Please try again.";
}
