import React from "react";

interface UsageProgressBarProps {
  label: string;
  featureCode: string;
  currentValue: number;
  limitValue: number; // -1 for unlimited
  unit?: string;
}

export function UsageProgressBar({
  label,
  featureCode,
  currentValue,
  limitValue,
  unit = "",
}: UsageProgressBarProps) {
  const isUnlimited = limitValue === -1 || limitValue == null;
  const percentage = isUnlimited
    ? 0
    : Math.min(100, Math.round((currentValue / limitValue) * 100));

  const isNearLimit = !isUnlimited && percentage >= 80 && percentage < 100;
  const isExceeded = !isUnlimited && percentage >= 100;

  const getBarColor = () => {
    if (isExceeded) return "bg-rose-500";
    if (isNearLimit) return "bg-amber-500";
    return "bg-primary";
  };

  return (
    <div className="space-y-2 p-4 rounded-xl border bg-card/60">
      <div className="flex items-center justify-between text-sm">
        <div>
          <span className="font-semibold text-foreground">{label}</span>
          <span className="text-xs text-muted-foreground ml-2 font-mono">
            ({featureCode})
          </span>
        </div>
        <div className="font-medium text-sm">
          <span className={isExceeded ? "text-rose-600 font-bold" : "text-foreground"}>
            {currentValue.toLocaleString()}
          </span>
          <span className="text-muted-foreground">
            {" "}
            / {isUnlimited ? "Unlimited" : `${limitValue.toLocaleString()} ${unit}`.trim()}
          </span>
        </div>
      </div>

      {!isUnlimited && (
        <div className="w-full bg-muted rounded-full h-2.5 overflow-hidden">
          <div
            className={`h-2.5 rounded-full transition-all duration-500 ${getBarColor()}`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      )}

      {!isUnlimited && (
        <div className="flex justify-between items-center text-xs text-muted-foreground">
          <span>{percentage}% utilized</span>
          {isExceeded && (
            <span className="text-rose-600 font-semibold">Limit reached</span>
          )}
          {isNearLimit && !isExceeded && (
            <span className="text-amber-600 font-medium">Approaching limit</span>
          )}
        </div>
      )}
    </div>
  );
}
