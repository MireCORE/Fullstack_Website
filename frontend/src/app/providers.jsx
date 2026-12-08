import { lazy, Suspense } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { env } from "@/config/env";
import ThemeProvider from "@/providers/ThemeProvider";
import PreferencesProvider from "@/providers/PreferencesProvider";
import AuthProvider from "@/auth/AuthProvider";
import { Toaster } from "@/components/ui/sonner";

// TanStack Query Devtools: the floating palm-tree button that lists every request,
// cache entry and mutation. Loaded ONLY in development, never shipped to production.
const QueryDevtools = env.isDev
  ? lazy(() => import("@tanstack/react-query-devtools").then((module) => ({ default: module.ReactQueryDevtools })))
  : null;

export default function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <PreferencesProvider>
            {children}
            <Toaster />
          </PreferencesProvider>
        </AuthProvider>
        {QueryDevtools && (
          <Suspense fallback={null}>
            <QueryDevtools initialIsOpen={false} buttonPosition="bottom-left" />
          </Suspense>
        )}
      </QueryClientProvider>
    </ThemeProvider>
  );
}
