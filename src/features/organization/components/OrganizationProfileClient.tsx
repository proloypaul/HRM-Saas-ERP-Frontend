"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Building2, MapPin, Plus, Save, Trash2 } from "lucide-react";
import {
  useBranches,
  useCreateWorkLocation,
  useDeleteWorkLocation,
  useOrganizationProfile,
  useUpdateOrganizationProfile,
  useWorkLocations,
} from "../hooks/useOrganization";
import { WorkLocationType } from "../types/organization.types";

export function OrganizationProfileClient() {
  const { data: profile, isLoading } = useOrganizationProfile();
  const updateProfile = useUpdateOrganizationProfile();
  const { data: locations = [] } = useWorkLocations();
  const { data: branches = [] } = useBranches();
  const createLocation = useCreateWorkLocation();
  const deleteLocation = useDeleteWorkLocation();

  const [legalName, setLegalName] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [industry, setIndustry] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  // Quick work location form
  const [locCode, setLocCode] = useState("");
  const [locName, setLocName] = useState("");
  const [locType, setLocType] = useState<WorkLocationType>("ON_SITE");
  const [locBranchId, setLocBranchId] = useState("");

  useEffect(() => {
    if (profile) {
      setLegalName(profile.legalName || "");
      setDisplayName(profile.displayName || "");
      setIndustry(profile.industry || "");
      setEmail(profile.email || "");
      setPhone(profile.phone || "");
      setWebsite(profile.website || "");
      setCountry(profile.country || "");
      setCity(profile.city || "");
    }
  }, [profile]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavedMsg(null);
    await updateProfile.mutateAsync({
      legalName,
      displayName,
      industry,
      email,
      phone,
      website,
      country,
      city,
    });
    setSavedMsg("Organization profile saved.");
  };

  const handleAddLocation = async (e: React.FormEvent) => {
    e.preventDefault();
    await createLocation.mutateAsync({
      code: locCode,
      name: locName,
      locationType: locType,
      branchId: locBranchId || undefined,
    });
    setLocCode("");
    setLocName("");
  };

  if (isLoading) {
    return <div className="h-48 bg-muted rounded-2xl animate-pulse" />;
  }

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-5">
        <div>
          <h1 className="text-2xl font-black text-foreground tracking-tight flex items-center gap-2">
            <Building2 className="w-6 h-6 text-primary" />
            <span>Organization Settings</span>
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Configure your company legal profile, headquarters, and work locations.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs font-semibold">
          <Link href="/dashboard/organization/branches" className="px-3 py-2 rounded-xl border bg-card hover:bg-muted transition">Branches</Link>
          <Link href="/dashboard/organization/departments" className="px-3 py-2 rounded-xl border bg-card hover:bg-muted transition">Departments</Link>
          <Link href="/dashboard/organization/designations" className="px-3 py-2 rounded-xl border bg-card hover:bg-muted transition">Designations</Link>
          <Link href="/dashboard/organization/positions" className="px-3 py-2 rounded-xl border bg-card hover:bg-muted transition">Positions</Link>
          <Link href="/dashboard/organization/structure" className="px-3 py-2 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 transition">Org Tree</Link>
        </div>
      </div>

      {/* Profile Form */}
      <form onSubmit={handleSaveProfile} className="bg-card border rounded-2xl p-6 space-y-5 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-foreground">Company Profile</h2>
          {savedMsg && <span className="text-xs font-semibold text-emerald-600">{savedMsg}</span>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="space-y-1">
            <label className="font-semibold">Legal Name *</label>
            <input required value={legalName} onChange={(e) => setLegalName(e.target.value)} className="w-full p-2.5 rounded-xl border bg-background" />
          </div>
          <div className="space-y-1">
            <label className="font-semibold">Display Name *</label>
            <input required value={displayName} onChange={(e) => setDisplayName(e.target.value)} className="w-full p-2.5 rounded-xl border bg-background" />
          </div>
          <div className="space-y-1">
            <label className="font-semibold">Industry</label>
            <input value={industry} onChange={(e) => setIndustry(e.target.value)} placeholder="Software / SaaS" className="w-full p-2.5 rounded-xl border bg-background" />
          </div>
          <div className="space-y-1">
            <label className="font-semibold">Official Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-2.5 rounded-xl border bg-background" />
          </div>
          <div className="space-y-1">
            <label className="font-semibold">Phone</label>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full p-2.5 rounded-xl border bg-background" />
          </div>
          <div className="space-y-1">
            <label className="font-semibold">Website</label>
            <input value={website} onChange={(e) => setWebsite(e.target.value)} placeholder="https://..." className="w-full p-2.5 rounded-xl border bg-background" />
          </div>
          <div className="space-y-1">
            <label className="font-semibold">City</label>
            <input value={city} onChange={(e) => setCity(e.target.value)} className="w-full p-2.5 rounded-xl border bg-background" />
          </div>
          <div className="space-y-1">
            <label className="font-semibold">Country</label>
            <input value={country} onChange={(e) => setCountry(e.target.value)} className="w-full p-2.5 rounded-xl border bg-background" />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={updateProfile.isPending}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition"
          >
            <Save className="w-4 h-4" />
            <span>{updateProfile.isPending ? "Saving..." : "Save Profile"}</span>
          </button>
        </div>
      </form>

      {/* Work Locations */}
      <div className="bg-card border rounded-2xl p-6 space-y-5 shadow-sm">
        <h2 className="text-base font-bold text-foreground flex items-center gap-2">
          <MapPin className="w-4 h-4 text-primary" />
          <span>Work Locations ({locations.length})</span>
        </h2>

        <form onSubmit={handleAddLocation} className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-xs">
          <input required placeholder="Code (e.g. NYC-HQ)" value={locCode} onChange={(e) => setLocCode(e.target.value)} className="p-2 rounded-xl border bg-background uppercase font-mono" />
          <input required placeholder="Location Name" value={locName} onChange={(e) => setLocName(e.target.value)} className="p-2 rounded-xl border bg-background sm:col-span-2" />
          <select value={locType} onChange={(e) => setLocType(e.target.value as WorkLocationType)} className="p-2 rounded-xl border bg-background">
            <option value="ON_SITE">On-Site</option>
            <option value="REMOTE">Remote</option>
            <option value="HYBRID">Hybrid</option>
            <option value="CLIENT_SITE">Client Site</option>
          </select>
          <select value={locBranchId} onChange={(e) => setLocBranchId(e.target.value)} className="p-2 rounded-xl border bg-background">
            <option value="">No Branch</option>
            {branches.map((b) => (
              <option key={b.id} value={b.id}>{b.name}</option>
            ))}
          </select>
          <button type="submit" disabled={createLocation.isPending} className="sm:col-span-5 inline-flex items-center justify-center gap-1.5 py-2 px-4 rounded-xl bg-secondary text-secondary-foreground font-semibold hover:bg-secondary/80 transition">
            <Plus className="w-4 h-4" />
            <span>Add Work Location</span>
          </button>
        </form>

        <div className="divide-y border rounded-xl overflow-hidden text-xs">
          {locations.length === 0 ? (
            <div className="p-6 text-center text-muted-foreground">No work locations configured yet.</div>
          ) : (
            locations.map((loc) => (
              <div key={loc.id} className="p-3.5 flex items-center justify-between hover:bg-muted/30">
                <div>
                  <span className="font-bold text-foreground">{loc.name}</span>
                  <span className="ml-2 font-mono text-[11px] text-muted-foreground">({loc.code})</span>
                  <span className="ml-2 px-2 py-0.5 rounded bg-muted text-[10px] font-semibold">{loc.locationType}</span>
                  {loc.branchName && <span className="ml-2 text-muted-foreground">• {loc.branchName}</span>}
                </div>
                <button type="button" onClick={() => deleteLocation.mutate(loc.id)} className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
