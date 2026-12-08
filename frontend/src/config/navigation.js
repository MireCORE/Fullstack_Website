import { LayoutDashboardIcon, ReceiptTextIcon, ChartColumnIcon, UserRoundIcon, ShieldCheckIcon } from "lucide-react";
import { PATHS } from "./paths";

export const NAV_ITEMS = [
  { to: PATHS.dashboard, label: "Overview", icon: LayoutDashboardIcon },
  { to: PATHS.transactions, label: "Transactions", icon: ReceiptTextIcon },
  { to: PATHS.reports, label: "Reports", icon: ChartColumnIcon },
  { to: PATHS.profile, label: "Profile & security", icon: UserRoundIcon },
];

export const ADMIN_NAV_ITEMS = [
  { to: PATHS.admin, label: "Admin overview", icon: ShieldCheckIcon },
];
