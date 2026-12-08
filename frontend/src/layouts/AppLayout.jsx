import { useEffect, useState } from "react";
import { Outlet, useMatches, useNavigation } from "react-router";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import TransactionDialogProvider from "@/features/transactions/TransactionDialogProvider";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

// Layout of every private page: sidebar + top bar + the page itself.
export default function AppLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigation = useNavigation();
  const matches = useMatches();
  const title = [...matches].reverse().find((match) => match.handle?.title)?.handle.title ?? "Overview";

  useEffect(() => {
    document.title = `${title} · Pennywise`;
  }, [title]);

  return (
    <TransactionDialogProvider>
      <a href="#main-content" className="sr-only z-50 rounded-md bg-background px-3 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>

      {navigation.state === "loading" && (
        <div className="fixed inset-x-0 top-0 z-50 h-0.5 overflow-hidden bg-primary/20" role="progressbar" aria-label="Loading page">
          <div className="h-full w-1/3 animate-pulse bg-primary" />
        </div>
      )}

      <div className="min-h-svh lg:pl-64">
        <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-sidebar-border lg:block">
          <Sidebar />
        </aside>

        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetContent>
            <SheetTitle>Navigation</SheetTitle>
            <Sidebar onNavigate={() => setMenuOpen(false)} />
          </SheetContent>
        </Sheet>

        <Topbar title={title} onOpenMenu={() => setMenuOpen(true)} />
        <main id="main-content" className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:py-8">
          <Outlet />
        </main>
      </div>
    </TransactionDialogProvider>
  );
}
