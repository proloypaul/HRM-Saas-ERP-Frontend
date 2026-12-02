"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Building2, FolderTree, Network } from "lucide-react";
import { useOrganizationStructure } from "../hooks/useOrganization";
import { Department } from "../types/organization.types";

function DepartmentNode({ node, depth = 0 }: { node: Department; depth?: number }) {
  return (
    <div className="space-y-2" style={{ marginLeft: depth > 0 ? `${depth * 20}px` : 0 }}>
      <div className="p-3 rounded-xl border bg-card flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-2.5">
          <FolderTree className="w-4 h-4 text-primary shrink-0" />
          <div>
            <span className="font-bold text-xs text-foreground">{node.name}</span>
            <span className="ml-2 font-mono text-[11px] text-muted-foreground">({node.code})</span>
            {node.branchName && (
              <span className="ml-2 text-[10px] bg-muted px-1.5 py-0.5 rounded">{node.branchName}</span>
            )}
          </div>
        </div>
        <span className="text-[11px] text-muted-foreground">
          {node.children?.length || 0} sub-departments
        </span>
      </div>

      {node.children && node.children.length > 0 && (
        <div className="border-l-2 border-primary/20 pl-3 space-y-2">
          {node.children.map((child) => (
            <DepartmentNode key={child.id} node={child} depth={1} />
          ))}
        </div>
      )}
    </div>
  );
}

export function OrganizationStructureClient() {
  const { data: structure, isLoading } = useOrganizationStructure();

  if (isLoading) {
    return <div className="h-64 bg-muted rounded-2xl animate-pulse" />;
  }

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      <div className="border-b pb-5">
        <Link href="/dashboard/organization" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground mb-2">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Organization</span>
        </Link>
        <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
          <Network className="w-6 h-6 text-primary" />
          <span>Organizational Hierarchy Tree</span>
        </h1>
      </div>

      {structure && (
        <>
          <div className="p-5 rounded-2xl border bg-card flex items-center gap-4 shadow-sm">
            <div className="p-3 rounded-xl bg-primary/10 text-primary">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <div className="font-black text-lg text-foreground">{structure.profile?.displayName}</div>
              <div className="text-xs text-muted-foreground">
                {structure.branches.length} Branches • {structure.locations.length} Locations •{" "}
                {structure.positions.length} Positions
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-bold text-foreground uppercase tracking-wider">
              Department Hierarchy
            </h2>
            {structure.departmentTree.length === 0 ? (
              <div className="p-8 text-center border rounded-2xl bg-card text-xs text-muted-foreground">
                No departments configured yet.
              </div>
            ) : (
              <div className="space-y-3">
                {structure.departmentTree.map((root) => (
                  <DepartmentNode key={root.id} node={root} />
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
