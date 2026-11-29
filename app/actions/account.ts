"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { supabaseConfigured } from "@/lib/env";
import { authClient } from "@/lib/supabase/server";
import { db } from "@/lib/supabase/admin";
import { currentProfile, homeFor } from "@/lib/auth";
import { fail, isPhone, ok, opt, str, type FormState } from "@/lib/forms";

export async function signIn(_: FormState, fd: FormData): Promise<FormState> {
  if (!supabaseConfigured) return fail("Login is not set up yet.");
  const email = str(fd, "email", 200).toLowerCase();
  const password = str(fd, "password", 200);
  if (!email || !password) return fail("Enter your email and password.");
  const supabase = await authClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data.user) return fail("Incorrect email or password.");
  const { data: profile } = await db().from("profiles").select("role, status").eq("id", data.user.id).maybeSingle();
  if (!profile || profile.status !== "active") {
    await supabase.auth.signOut();
    return fail("This account is not active. Please contact the office.");
  }
  redirect(homeFor(profile.role));
}

export async function changePassword(_: FormState, fd: FormData): Promise<FormState> {
  const me = await currentProfile();
  if (!me) return fail("Please sign in again.");
  const current = str(fd, "current", 200);
  const next = str(fd, "next", 200);
  if (next.length < 8 || !/[a-zA-Z]/.test(next) || !/\d/.test(next)) {
    return fail("New password must be at least 8 characters, with a letter and a number.");
  }
  const supabase = await authClient();
  const { error: authErr } = await supabase.auth.signInWithPassword({ email: me.email, password: current });
  if (authErr) return fail("Current password is incorrect.");
  const { error } = await supabase.auth.updateUser({ password: next });
  if (error) return fail(error.message);
  return ok("Password updated.");
}

/** Members edit their own contact details (not role, code or designation) */
export async function updateMyProfile(_: FormState, fd: FormData): Promise<FormState> {
  const me = await currentProfile();
  if (!me) return fail("Please sign in again.");
  const phone = str(fd, "phone", 20);
  if (phone && !isPhone(phone)) return fail("Please enter a valid phone number.");
  await db().from("profiles").update({ phone: phone || null }).eq("id", me.id);
  const { error } = await db()
    .from("members")
    .update({
      phone: phone || null,
      city: opt(fd, "city", 120),
      state: opt(fd, "state", 120),
      blood_group: opt(fd, "blood_group", 5),
      address: opt(fd, "address", 500),
    })
    .eq("user_id", me.id);
  if (error) return fail(error.message);
  revalidatePath("/member", "layout");
  return ok("Profile saved.");
}
