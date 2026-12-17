"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, FileText, Trash2, Upload } from "lucide-react";
import { useEmployeeDocuments } from "../hooks/useEmployees";
import { employeeApi } from "../api/employeeApi";
import { DocumentType } from "../types/employee.types";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/components/ui/toast";

export function EmployeeDocumentsClient({ id }: { id: string }) {
  const { data: docs = [], isLoading } = useEmployeeDocuments(id);
  const qc = useQueryClient();
  const { showToast } = useToast();

  const [title, setTitle] = useState("");
  const [docType, setDocType] = useState<DocumentType>("OFFER_LETTER");
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;
    try {
      setUploading(true);
      const { uploadUrl, s3Key } = await employeeApi.presignUpload(id, {
        fileName: file.name,
        contentType: file.type || "application/octet-stream",
        category: "DOCUMENT",
      });

      // Direct upload to S3 when configured (skip network PUT for local mock URLs)
      if (!uploadUrl.startsWith("https://s3.local.mock/")) {
        await fetch(uploadUrl, {
          method: "PUT",
          headers: { "Content-Type": file.type || "application/octet-stream" },
          body: file,
        });
      }

      await employeeApi.addDocument(id, {
        documentType: docType,
        title,
        fileName: file.name,
        s3Key,
        mimeType: file.type,
        fileSizeBytes: file.size,
      });

      showToast("Document uploaded & saved", "success");
      setTitle("");
      setFile(null);
      qc.invalidateQueries({ queryKey: ["employees", "documents", id] });
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (docId: string) => {
    await employeeApi.deleteDocument(id, docId);
    showToast("Document deleted from S3 & records", "warning");
    qc.invalidateQueries({ queryKey: ["employees", "documents", id] });
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      <div className="border-b pb-5">
        <Link href={`/dashboard/employees/${id}`} className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground mb-2">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Employee</span>
        </Link>
        <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
          <FileText className="w-6 h-6 text-primary" />
          <span>Employee Documents</span>
        </h1>
      </div>

      <form onSubmit={handleUpload} className="bg-card border rounded-2xl p-6 space-y-4 shadow-sm text-xs">
        <h2 className="font-bold text-sm">Upload Document (Direct to AWS S3)</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input required placeholder="Document Title" value={title} onChange={(e) => setTitle(e.target.value)} className="p-2.5 rounded-xl border bg-background" />
          <select value={docType} onChange={(e) => setDocType(e.target.value as DocumentType)} className="p-2.5 rounded-xl border bg-background">
            <option value="OFFER_LETTER">Offer Letter</option>
            <option value="CONTRACT">Contract</option>
            <option value="NATIONAL_ID">National ID</option>
            <option value="PASSPORT">Passport</option>
            <option value="CERTIFICATE">Certificate</option>
            <option value="OTHER">Other</option>
          </select>
          <label className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border border-dashed border-primary/50 bg-primary/5 hover:bg-primary/10 cursor-pointer transition">
            <span className="truncate text-foreground font-medium">
              {file ? `${file.name} (${(file.size / 1024).toFixed(1)} KB)` : "Click to choose file (PDF, PNG, JPG)..."}
            </span>
            <Upload className="w-4 h-4 text-primary shrink-0" />
            <input
              required
              type="file"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="sr-only"
            />
          </label>
        </div>
        <button type="submit" disabled={uploading} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold">
          <Upload className="w-4 h-4" />
          <span>{uploading ? "Uploading..." : "Upload Document"}</span>
        </button>
      </form>

      <div className="border rounded-2xl bg-card divide-y text-xs">
        {isLoading ? (
          <div className="p-6 text-muted-foreground">Loading documents...</div>
        ) : docs.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">No documents uploaded yet.</div>
        ) : (
          docs.map((doc) => (
            <div key={doc.id} className="p-4 flex items-center justify-between">
              <div>
                <div className="font-bold text-foreground">{doc.title}</div>
                <div className="text-[11px] text-muted-foreground">
                  {doc.documentType} • {doc.fileName}
                </div>
              </div>
              <button type="button" onClick={() => handleDelete(doc.id)} className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
