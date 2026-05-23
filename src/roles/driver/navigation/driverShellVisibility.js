import { DRIVER_ROUTE_PATHS } from "../../../constants/appRoutes.js";

/**
 * Determines whether DriverPrimaryNavigation should be shown.
 * Only show nav on driver dashboard and operational pages.
 * Auth pages get no nav.
 */
const navigationPrefixes = [
  DRIVER_ROUTE_PATHS.DASHBOARD,
  DRIVER_ROUTE_PATHS.ACTIVITY,
  DRIVER_ROUTE_PATHS.EARNINGS,
  DRIVER_ROUTE_PATHS.WALLET,
  DRIVER_ROUTE_PATHS.PROFILE,
];

export function driverShellShowsPrimaryNavigation(pathname) {
  return navigationPrefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}
