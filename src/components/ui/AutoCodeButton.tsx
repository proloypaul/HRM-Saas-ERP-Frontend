"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { generateModuleCode } from "@/lib/utils/codeGenerator";

interface AutoCodeButtonProps {
  prefix: string;
  onGenerate: (code: string) => void;
  title?: string;
  className?: string;
}

export function AutoCodeButton({
  prefix,
  onGenerate,
  title,
  className = "",
}: AutoCodeButtonProps) {
  return (
    <button
      type="button"
      onClick={() => onGenerate(generateModuleCode(prefix))}
      className={`inline-flex items-center gap-1 px-2.5 py-2 rounded-xl border bg-muted hover:bg-muted/80 font-semibold whitespace-nowrap ${className}`}
      title={title ?? `Auto-generate ${prefix.toUpperCase()} code`}
    >
      <Sparkles className="w-3.5 h-3.5 text-primary" />
      <span>Auto</span>
    </button>
  );
}
