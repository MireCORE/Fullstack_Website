import { Outlet } from "react-router";
import { LockKeyholeIcon, ShieldCheckIcon, TrendingUpIcon } from "lucide-react";
import { Brand } from "@/components/common/brand";
import { ThemeToggle } from "@/components/common/theme-toggle";

const HIGHLIGHTS = [
  { icon: TrendingUpIcon, title: "Know where every dollar goes", text: "Income, expenses and trends in one clear view." },
  { icon: ShieldCheckIcon, title: "Private by design", text: "Every record is scoped to your account only." },
  { icon: LockKeyholeIcon, title: "Protected sessions", text: "Automatic sign-out when you're away." },
];

// Shared shell for /sign-in and /sign-up. Each page is its own route.
export default function AuthLayout() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-6 p-6 md:p-10">
        <div className="flex items-center justify-between">
          <Brand />
          <ThemeToggle />
        </div>
        <main className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-sm">
            <Outlet />
          </div>
        </main>
        <p className="text-center text-xs text-muted-foreground">Your financial data is private and securely protected.</p>
      </div>

      <aside className="relative hidden flex-col justify-between overflow-hidden bg-primary p-10 text-primary-foreground lg:flex" aria-hidden="true">
        <div className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-primary-foreground/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-16 size-96 rounded-full bg-primary-foreground/10 blur-2xl" />
        <p className="relative font-heading text-sm font-semibold tracking-widest uppercase opacity-80">A little more clarity. A lot more confidence.</p>
        <ul className="relative space-y-6">
          {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary-foreground/15">
                <Icon className="size-5" />
              </span>
              <div>
                <p className="font-heading font-semibold">{title}</p>
                <p className="text-sm opacity-80">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
