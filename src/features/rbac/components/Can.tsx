"use client";

import React from "react";
import { useMyPermissions } from "../hooks/useRbac";

interface CanProps {
  permission?: string;
  anyPermissions?: string[];
  allPermissions?: string[];
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function Can({
  permission,
  anyPermissions,
  allPermissions,
  children,
  fallback = null,
}: CanProps) {
  const { data: permissions = [] } = useMyPermissions();

  let hasAccess = false;

  if (permission) {
    hasAccess = permissions.includes(permission);
  } else if (anyPermissions && anyPermissions.length > 0) {
    hasAccess = anyPermissions.some((p) => permissions.includes(p));
  } else if (allPermissions && allPermissions.length > 0) {
    hasAccess = allPermissions.every((p) => permissions.includes(p));
  }

  if (!hasAccess) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
