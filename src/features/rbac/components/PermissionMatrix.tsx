"use client";

import React from "react";
import { ModulePermissions } from "../types/rbac.types";

interface PermissionMatrixProps {
  catalog: ModulePermissions[];
  selectedPermissions: Set<String> | string[];
  onChange: (updatedPermissions: string[]) => void;
  disabled?: boolean;
}

export function PermissionMatrix({
  catalog,
  selectedPermissions,
  onChange,
  disabled = false,
}: PermissionMatrixProps) {
  const currentSet = new Set(selectedPermissions);

  const togglePermission = (code: string) => {
    if (disabled) return;
    const next = new Set(currentSet);
    if (next.has(code)) {
      next.delete(code);
    } else {
      next.add(code);
    }
    onChange(Array.from(next) as string[]);
  };

  const toggleModuleAll = (modulePermCodes: string[]) => {
    if (disabled) return;
    const next = new Set(currentSet);
    const allSelected = modulePermCodes.every((c) => next.has(c));

    if (allSelected) {
      modulePermCodes.forEach((c) => next.delete(c));
    } else {
      modulePermCodes.forEach((c) => next.add(c));
    }
    onChange(Array.from(next) as string[]);
  };

  return (
    <div className="space-y-6">
      {catalog.map((group) => {
        const moduleCodes = group.permissions.map((p) => p.code);
        const allSelected = moduleCodes.length > 0 && moduleCodes.every((c) => currentSet.has(c));
        const someSelected = moduleCodes.some((c) => currentSet.has(c)) && !allSelected;

        return (
          <div
            key={group.module}
            className="border rounded-xl bg-card overflow-hidden shadow-sm"
          >
            <div className="bg-muted/40 px-4 py-3 flex items-center justify-between border-b">
              <div>
                <h3 className="font-semibold text-sm tracking-tight text-foreground">
                  {group.moduleName}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {group.permissions.length} granular operational permissions
                </p>
              </div>
              <button
                type="button"
                disabled={disabled}
                onClick={() => toggleModuleAll(moduleCodes)}
                className="text-xs px-2.5 py-1 rounded bg-background border hover:bg-muted text-foreground transition font-medium disabled:opacity-50"
              >
                {allSelected ? "Deselect All" : someSelected ? "Select Rest" : "Select All"}
              </button>
            </div>

            <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-3">
              {group.permissions.map((perm) => {
                const isChecked = currentSet.has(perm.code);
                return (
                  <label
                    key={perm.id}
                    className={`flex items-start gap-3 p-3 rounded-lg border transition cursor-pointer select-none ${
                      isChecked
                        ? "bg-primary/5 border-primary/40 text-foreground"
                        : "bg-background border-border/80 hover:bg-muted/30 text-muted-foreground"
                    } ${disabled ? "opacity-60 cursor-not-allowed" : ""}`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      disabled={disabled}
                      onChange={() => togglePermission(perm.code)}
                      className="mt-1 h-4 w-4 rounded border-border text-primary focus:ring-primary"
                    />
                    <div className="space-y-0.5 text-xs">
                      <div className="font-medium text-foreground flex items-center gap-1.5">
                        {perm.displayName}
                        <code className="text-[10px] bg-muted px-1.5 py-0.2 rounded text-muted-foreground font-mono">
                          {perm.code}
                        </code>
                      </div>
                      {perm.description && (
                        <p className="text-muted-foreground leading-relaxed">
                          {perm.description}
                        </p>
                      )}
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
