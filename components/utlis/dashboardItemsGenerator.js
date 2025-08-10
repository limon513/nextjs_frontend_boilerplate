import Link from "next/link";
import { allRoutes } from "../routes/allRoutes";

export const generateMenuItemsByRole = (role, owner) => {
  const prefix = `/${role}`;
  const buildMenuItem = (route) => {
    const fullPath = route.path ? `${prefix}${route.path}` : undefined;
    const isManagerCorner = route.isManagerCorner;
    const isSuperAdminAndBranchOwnerShow = owner?.isOwner;
    if (isManagerCorner && !isSuperAdminAndBranchOwnerShow) {
      return;
    }
    return {
      key: fullPath || route.label,
      icon: route.icon,
      label: fullPath ? (
        <Link href={fullPath}>{route.label}</Link>
      ) : (
        route.label
      ),
      children: route?.children
        ? route?.children?.map((child) => {
            const childPath = child.path ? `${prefix}${child.path}` : undefined;
            return {
              key: childPath || child.label,
              icon: child.icon,
              label: childPath ? (
                <Link href={childPath}>{child.label}</Link>
              ) : (
                child.label
              ),
            };
          })
        : undefined,
    };
  };

  const routes = allRoutes
    .filter((route) => route?.roles?.includes(role))
    .map(buildMenuItem);
  return routes;
};
