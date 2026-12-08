import { useNavigate } from "react-router";
import { ChevronDownIcon, LogOutIcon, MenuIcon, PlusIcon, UserRoundIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { UserAvatar } from "@/components/common/user-avatar";
import { PATHS } from "@/config/paths";
import { useAuth } from "@/auth/useAuth";
import { useTransactionDialog } from "@/features/transactions/useTransactionDialog";

export default function Topbar({ title, onOpenMenu }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { openTransactionDialog } = useTransactionDialog();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b bg-background/90 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/70 sm:px-6">
      <Button variant="ghost" size="icon" className="lg:hidden" onClick={onOpenMenu} aria-label="Open navigation">
        <MenuIcon />
      </Button>
      <p className="truncate text-sm text-muted-foreground">
        Workspace <span aria-hidden="true">/</span> <span className="font-medium text-foreground">{title}</span>
      </p>

      <div className="ml-auto flex items-center gap-2">
        <Button size="sm" onClick={() => openTransactionDialog()} className="hidden sm:inline-flex">
          <PlusIcon /> New transaction
        </Button>
        <Button size="icon" onClick={() => openTransactionDialog()} className="sm:hidden" aria-label="New transaction">
          <PlusIcon />
        </Button>
        <ThemeToggle />

        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="ghost" className="h-10 gap-2 px-2" aria-label="Account menu" />}>
            <UserAvatar user={user} className="size-7" />
            <span className="hidden max-w-28 truncate text-sm font-medium md:inline">{user?.name?.split(" ")[0]}</span>
            <ChevronDownIcon className="hidden md:block" />
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>
              <span className="block truncate">{user?.name}</span>
              <span className="block truncate text-xs font-normal text-muted-foreground">{user?.email}</span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => navigate(PATHS.profile)}><UserRoundIcon /> Profile & security</DropdownMenuItem>
            <DropdownMenuItem variant="destructive" onClick={() => navigate(PATHS.logout)}><LogOutIcon /> Sign out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
