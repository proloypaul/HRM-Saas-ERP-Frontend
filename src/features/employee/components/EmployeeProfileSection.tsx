"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";
import { Edit, Save, X } from "lucide-react";
import { employeeApi } from "../api/employeeApi";
import { EmployeeProfile } from "../types/employee.types";
import { useToast } from "@/components/ui/toast";

interface Props {
  employeeId: string;
  profile?: EmployeeProfile;
  userId?: string;
}

export function EmployeeProfileSection({ employeeId, profile, userId }: Props) {
  const [editing, setEditing] = useState(false);
  const qc = useQueryClient();
  const { showToast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<EmployeeProfile>({
    defaultValues: {
      dateOfBirth: profile?.dateOfBirth || "",
      gender: profile?.gender,
      maritalStatus: profile?.maritalStatus,
      nationality: profile?.nationality || "",
      bloodGroup: profile?.bloodGroup || "",
      nationalIdNumber: profile?.nationalIdNumber || "",
      passportNumber: profile?.passportNumber || "",
      taxIdNumber: profile?.taxIdNumber || "",
      bio: profile?.bio || "",
    },
  });

  const onSubmit = async (values: EmployeeProfile) => {
    await employeeApi.updateProfile(employeeId, values);
    showToast("Personal profile updated", "success");
    setEditing(false);
    qc.invalidateQueries({ queryKey: ["employees", "detail", employeeId] });
  };

  return (
    <div className="bg-card border rounded-2xl p-5 space-y-4 shadow-sm text-xs">
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-sm">Personal Information</h2>
        <button
          type="button"
          onClick={() => setEditing((v) => !v)}
          className="inline-flex items-center gap-1 text-primary font-semibold hover:underline"
        >
          {editing ? <X className="w-3.5 h-3.5" /> : <Edit className="w-3.5 h-3.5" />}
          <span>{editing ? "Cancel" : "Edit Profile"}</span>
        </button>
      </div>

      {editing ? (
        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-muted-foreground mb-1">Date of Birth</label>
            <input type="date" {...register("dateOfBirth")} className="w-full p-2 rounded-lg border bg-background" />
          </div>
          <div>
            <label className="block text-muted-foreground mb-1">Gender</label>
            <select {...register("gender")} className="w-full p-2 rounded-lg border bg-background">
              <option value="">Select</option>
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="OTHER">Other</option>
              <option value="PREFER_NOT_TO_SAY">Prefer not to say</option>
            </select>
          </div>
          <div>
            <label className="block text-muted-foreground mb-1">Marital Status</label>
            <select {...register("maritalStatus")} className="w-full p-2 rounded-lg border bg-background">
              <option value="">Select</option>
              <option value="SINGLE">Single</option>
              <option value="MARRIED">Married</option>
              <option value="DIVORCED">Divorced</option>
              <option value="WIDOWED">Widowed</option>
            </select>
          </div>
          <div>
            <label className="block text-muted-foreground mb-1">Nationality</label>
            <input {...register("nationality")} placeholder="e.g. Bangladeshi" className="w-full p-2 rounded-lg border bg-background" />
          </div>
          <div>
            <label className="block text-muted-foreground mb-1">Blood Group</label>
            <input {...register("bloodGroup")} placeholder="e.g. O+" className="w-full p-2 rounded-lg border bg-background" />
          </div>
          <div>
            <label className="block text-muted-foreground mb-1">National ID</label>
            <input {...register("nationalIdNumber")} className="w-full p-2 rounded-lg border bg-background" />
          </div>
          <div>
            <label className="block text-muted-foreground mb-1">Passport Number</label>
            <input {...register("passportNumber")} className="w-full p-2 rounded-lg border bg-background" />
          </div>
          <div>
            <label className="block text-muted-foreground mb-1">Tax ID / TIN</label>
            <input {...register("taxIdNumber")} className="w-full p-2 rounded-lg border bg-background" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-muted-foreground mb-1">Bio</label>
            <textarea {...register("bio")} rows={2} placeholder="Short bio..." className="w-full p-2 rounded-lg border bg-background" />
          </div>
          <div className="sm:col-span-2 flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isSubmitting ? "Saving..." : "Save Profile"}</span>
            </button>
          </div>
        </form>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div><span className="text-muted-foreground block">Gender</span><span className="font-semibold">{profile?.gender || "—"}</span></div>
          <div><span className="text-muted-foreground block">Marital Status</span><span className="font-semibold">{profile?.maritalStatus || "—"}</span></div>
          <div><span className="text-muted-foreground block">Nationality</span><span className="font-semibold">{profile?.nationality || "—"}</span></div>
          <div><span className="text-muted-foreground block">Blood Group</span><span className="font-semibold">{profile?.bloodGroup || "—"}</span></div>
          <div><span className="text-muted-foreground block">Date of Birth</span><span className="font-semibold">{profile?.dateOfBirth || "—"}</span></div>
          <div><span className="text-muted-foreground block">National ID</span><span className="font-semibold">{profile?.nationalIdNumber || "—"}</span></div>
          <div><span className="text-muted-foreground block">Passport</span><span className="font-semibold">{profile?.passportNumber || "—"}</span></div>
          <div><span className="text-muted-foreground block">Tax ID</span><span className="font-semibold">{profile?.taxIdNumber || "—"}</span></div>
          <div><span className="text-muted-foreground block">ERP Account</span><span className="font-semibold">{userId ? "Linked" : "Not Invited"}</span></div>
          <div className="col-span-2 sm:col-span-3"><span className="text-muted-foreground block">Bio</span><span className="font-semibold">{profile?.bio || "—"}</span></div>
        </div>
      )}
    </div>
  );
}
