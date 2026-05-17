import { USER_ROUTE_PATHS } from "../../../constants/appRoutes.js";

const navigationPrefixes = [
  USER_ROUTE_PATHS.DASHBOARD,
  USER_ROUTE_PATHS.DELIVERY,
  USER_ROUTE_PATHS.PAYMENTS,
  USER_ROUTE_PATHS.PROFILE,
];

export function userShellShowsPrimaryNavigation(pathname) {
  return navigationPrefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}
