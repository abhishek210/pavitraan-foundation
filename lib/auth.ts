import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { supabaseConfigured } from "@/lib/env";
import { authClient } from "@/lib/supabase/server";
import { db } from "@/lib/supabase/admin";
import type { Profile, Role } from "@/lib/types";

/** The signed-in user's profile, or null. Suspended accounts count as signed out. */
export const currentProfile = cache(async (): Promise<Profile | null> => {
  if (!supabaseConfigured) return null;
  const supabase = await authClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const { data } = await db().from("profiles").select("*").eq("id", user.id).maybeSingle();
  if (!data || data.status !== "active") return null;
  return data as Profile;
});

export async function requireRole(roles: Role[]): Promise<Profile> {
  const p = await currentProfile();
  if (!p) redirect("/login");
  if (!roles.includes(p.role)) redirect(homeFor(p.role));
  return p;
}

export function homeFor(role: Role) {
  return role === "member" ? "/member" : "/admin";
}

export const isStaff = (p: Profile | null) => !!p && (p.role === "admin" || p.role === "coordinator");
