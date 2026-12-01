import React from "react";
import { Download, FileText } from "lucide-react";
import { SubscriptionInvoice } from "../types/subscription.types";

interface InvoiceTableProps {
  invoices: SubscriptionInvoice[];
}

export function InvoiceTable({ invoices }: InvoiceTableProps) {
  if (invoices.length === 0) {
    return (
      <div className="text-center py-8 text-xs text-muted-foreground border rounded-xl bg-card">
        No billing invoices recorded yet.
      </div>
    );
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "PAID":
        return "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300";
      case "PENDING":
        return "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300";
      case "OVERDUE":
        return "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="overflow-x-auto border rounded-xl bg-card">
      <table className="w-full text-xs text-left">
        <thead className="bg-muted/50 border-b text-muted-foreground font-semibold">
          <tr>
            <th className="p-3">Invoice Number</th>
            <th className="p-3">Billing Cycle</th>
            <th className="p-3">Period</th>
            <th className="p-3">Total Amount</th>
            <th className="p-3">Status</th>
            <th className="p-3 text-right">Receipt / PDF</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {invoices.map((inv) => (
            <tr key={inv.id} className="hover:bg-muted/30 transition">
              <td className="p-3 font-semibold text-foreground flex items-center gap-2">
                <FileText className="w-3.5 h-3.5 text-muted-foreground" />
                <span>{inv.invoiceNumber}</span>
              </td>
              <td className="p-3 capitalize">{inv.billingCycle.toLowerCase()}</td>
              <td className="p-3 text-muted-foreground">
                {new Date(inv.periodStart).toLocaleDateString()} –{" "}
                {new Date(inv.periodEnd).toLocaleDateString()}
              </td>
              <td className="p-3 font-bold text-foreground">
                ${inv.totalAmount.toLocaleString()} {inv.currency}
              </td>
              <td className="p-3">
                <span
                  className={`inline-flex px-2 py-0.5 rounded text-[11px] font-semibold ${getStatusBadge(
                    inv.status
                  )}`}
                >
                  {inv.status}
                </span>
              </td>
              <td className="p-3 text-right">
                {inv.invoicePdfUrl ? (
                  <a
                    href={inv.invoicePdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-primary hover:underline font-medium"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </a>
                ) : (
                  <span className="text-muted-foreground italic">Electronic receipt</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
