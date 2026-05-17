import { LayoutDashboard, Truck, CreditCard, UserRound } from "lucide-react";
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
    label: "Delivery",
    to: USER_ROUTE_PATHS.DELIVERY,
    icon: Truck,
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
