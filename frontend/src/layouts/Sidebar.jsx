import { NavLink, Link } from "react-router";
import { LogOutIcon } from "lucide-react";
import { Brand } from "@/components/common/brand";
import { UserAvatar } from "@/components/common/user-avatar";
import { ADMIN_NAV_ITEMS, NAV_ITEMS } from "@/config/navigation";
import { PATHS } from "@/config/paths";
import { useAuth } from "@/auth/useAuth";
import { cn } from "@/lib/utils";

export default function Sidebar({ onNavigate }) {
  const { user, isAdmin } = useAuth();
  const items = isAdmin ? [...NAV_ITEMS, ...ADMIN_NAV_ITEMS] : NAV_ITEMS;

  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div className="flex h-16 items-center border-b border-sidebar-border px-5">
        <Link to={PATHS.dashboard} onClick={onNavigate} aria-label="Pennywise home"><Brand /></Link>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3" aria-label="Primary">
        <p className="px-3 pt-2 pb-1 text-xs font-medium tracking-wider text-muted-foreground uppercase">Workspace</p>
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end
            onClick={onNavigate}
            className={({ isActive }) => cn(
              "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
              isActive ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
            )}
          >
            <Icon className="size-4" aria-hidden="true" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <div className="flex items-center gap-3 rounded-md p-2">
          <UserAvatar user={user} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{user?.name}</p>
            <p className="truncate text-xs text-muted-foreground">{isAdmin ? "Administrator" : "Personal account"}</p>
          </div>
          <Link
            to={PATHS.logout}
            className="flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
            aria-label="Sign out"
            title="Sign out"
          >
            <LogOutIcon className="size-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
