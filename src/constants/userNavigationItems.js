import { LayoutDashboard, History, CreditCard, UserRound } from "lucide-react";
import { USER_ROUTE_PATHS } from "./appRoutes.js";

export const userPrimaryNavigationItems = [
  {
    key: "dashboard",
    label: "Home",
    to: USER_ROUTE_PATHS.DASHBOARD,
    icon: LayoutDashboard,
  },
  {
    key: "history",
    label: "History",
    to: USER_ROUTE_PATHS.HISTORY,
    icon: History,
  },
  {
    key: "payments",
    label: "Payments",
    to: USER_ROUTE_PATHS.PAYMENTS,
    icon: CreditCard,
  },
  {
    key: "profile",
    label: "Profile",
    to: USER_ROUTE_PATHS.PROFILE,
    icon: UserRound,
  },
];
