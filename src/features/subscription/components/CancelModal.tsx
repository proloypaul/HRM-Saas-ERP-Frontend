"use client";

import React, { useState } from "react";
import { AlertCircle, X } from "lucide-react";

interface CancelModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (reason: string, immediately: boolean) => Promise<void>;
}

export function CancelModal({ isOpen, onClose, onConfirm }: CancelModalProps) {
  const [reason, setReason] = useState("");
  const [immediately, setImmediately] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason.trim()) {
      setError("Please provide a reason for cancellation.");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await onConfirm(reason.trim(), immediately);
      onClose();
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Failed to process cancellation.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-card border rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center gap-2 text-rose-600">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <h3 className="font-bold text-base text-foreground">Cancel Subscription</h3>
          </div>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground rounded-lg p-1.5 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 rounded-lg bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300 text-xs border border-rose-200 dark:border-rose-800">
              {error}
            </div>
          )}

          <p className="text-xs text-muted-foreground leading-relaxed">
            We are sorry to see you go. Please let us know why you are cancelling so we can improve our services.
          </p>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-foreground">
              Reason for Cancellation <span className="text-rose-500">*</span>
            </label>
            <textarea
              required
              rows={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="E.g., Downsizing team, missing feature, transitioning system..."
              className="w-full text-xs p-2.5 rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition"
            />
          </div>

          <div className="space-y-2 pt-2">
            <label className="flex items-center gap-2 cursor-pointer text-xs">
              <input
                type="checkbox"
                checked={immediately}
                onChange={(e) => setImmediately(e.target.checked)}
                className="rounded text-primary"
              />
              <span className="font-medium text-foreground">
                Cancel immediately and terminate feature access now
              </span>
            </label>
            <p className="text-[11px] text-muted-foreground pl-5">
              If unchecked, you will retain access until the end of your current billing period.
            </p>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="px-4 py-2 text-xs font-semibold rounded-lg text-foreground hover:bg-muted transition"
            >
              Keep Subscription
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-rose-600 text-white shadow hover:bg-rose-700 transition disabled:opacity-50"
            >
              {loading ? "Cancelling..." : "Confirm Cancellation"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
