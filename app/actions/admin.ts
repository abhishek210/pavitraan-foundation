"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { currentProfile } from "@/lib/auth";
import { db } from "@/lib/supabase/admin";
import { fromDateTimeInput, slugify } from "@/lib/format";
import {
  bool, fail, isEmail, isPan, isPhone, isUuid, long, num, ok, oneOf, opt, str, type FormState,
} from "@/lib/forms";
import { fileOrUrl } from "@/lib/upload";
import type { Profile, Role } from "@/lib/types";

/* ─── Guards ─────────────────────────────────────────────────── */

async function guard(roles: Role[]): Promise<Profile | null> {
  const me = await currentProfile();
  return me && roles.includes(me.role) ? me : null;
}
const ADMIN: Role[] = ["admin"];
const STAFF: Role[] = ["admin", "coordinator"];
const DENIED = fail("You do not have permission to do this.");

function done(message: string) {
  revalidatePath("/", "layout");
  return ok(message);
}

/** Insert when there is no id, update otherwise */
async function save(table: string, fd: FormData, row: Record<string, unknown>) {
  const id = str(fd, "id");
  if (id && !isUuid(id)) return { error: "Invalid record." };
  const q = id ? db().from(table).update(row).eq("id", id) : db().from(table).insert(row);
  const { error } = await q;
  return { error: error?.message, updated: !!id };
}

async function remove(table: string, fd: FormData, roles: Role[]): Promise<FormState> {
  if (!(await guard(roles))) return DENIED;
  const id = str(fd, "id");
  if (!isUuid(id)) return fail("Invalid record.");
  const { error } = await db().from(table).delete().eq("id", id);
  if (error) return fail(error.message);
  return done("Deleted.");
}

/* ─── Settings ───────────────────────────────────────────────── */

export async function saveSettings(_: FormState, fd: FormData): Promise<FormState> {
  if (!(await guard(ADMIN))) return DENIED;
  const qr = await fileOrUrl(fd, "upi_qr_url", { folder: "settings" });
  if (qr.error) return fail(qr.error);
  const email = str(fd, "email", 200);
  if (email && !isEmail(email)) return fail("Please enter a valid email address.");
  const pan = str(fd, "pan", 10).toUpperCase();
  if (pan && !isPan(pan)) return fail("NGO PAN should look like AARCP5218P.");
  const text = (k: string, max = 500) => opt(fd, k, max);
  const { error } = await db()
    .from("settings")
    .update({
      org_name: str(fd, "org_name", 120) || "Pavitraan Foundation",
      tagline: text("tagline"),
      short_about: text("short_about", 1000),
      about: long(fd, "about"),
      phone: text("phone", 30),
      whatsapp: (str(fd, "whatsapp", 20).replace(/\D/g, "") || null),
      email: email.toLowerCase() || null,
      address: text("address"),
      upi_id: text("upi_id", 100),
      upi_qr_url: qr.url,
      pan: pan || null,
      reg_number: text("reg_number", 100),
      urn_80g: text("urn_80g", 100),
      approval_80g_date: text("approval_80g_date", 50),
      approval_80g_validity: text("approval_80g_validity", 100),
      reg_12a: text("reg_12a", 100),
      darpan: text("darpan", 100),
      signatory_name: text("signatory_name", 120),
      signatory_title: text("signatory_title", 120),
      established_year: text("established_year", 10),
      receipt_note: text("receipt_note", 2000),
      show_80g: bool(fd, "show_80g"),
      facebook: text("facebook"),
      instagram: text("instagram"),
      youtube: text("youtube"),
      x: text("x"),
      updated_at: new Date().toISOString(),
    })
    .eq("id", 1);
  if (error) return fail(error.message);
  return done("Settings saved.");
}

/* ─── Members ────────────────────────────────────────────────── */

function memberRow(fd: FormData, photo: string | null) {
  return {
    name: str(fd, "name", 120),
    email: str(fd, "email", 200).toLowerCase() || null,
    phone: opt(fd, "phone", 20),
    designation: str(fd, "designation", 120) || "Volunteer",
    team: oneOf(fd, "team", ["leadership", "member", "volunteer"] as const, "volunteer"),
    status: oneOf(fd, "status", ["active", "inactive"] as const, "active"),
    city: opt(fd, "city", 120),
    state: opt(fd, "state", 120),
    blood_group: opt(fd, "blood_group", 5),
    dob: opt(fd, "dob", 10),
    joined_on: str(fd, "joined_on", 10) || new Date().toISOString().slice(0, 10),
    valid_until: opt(fd, "valid_until", 10),
    address: opt(fd, "address", 500),
    photo_url: photo,
    is_public: bool(fd, "is_public"),
    sort_order: num(fd, "sort_order") ?? 100,
  };
}

export async function saveMember(_: FormState, fd: FormData): Promise<FormState> {
  if (!(await guard(ADMIN))) return DENIED;
  const photo = await fileOrUrl(fd, "photo_url", { folder: "members" });
  if (photo.error) return fail(photo.error);
  const row = memberRow(fd, photo.url);
  if (row.name.length < 2) return fail("Name is required.");
  if (row.email && !isEmail(row.email)) return fail("Please enter a valid email address.");
  if (row.phone && !isPhone(row.phone)) return fail("Please enter a valid phone number.");
  const r = await save("members", fd, row);
  if (r.error) return fail(r.error);
  return done(r.updated ? "Member updated." : "Member added. Their code, ID card and certificate are ready.");
}

export const deleteMember = async (_: FormState, fd: FormData) => remove("members", fd, ADMIN);

/* ─── Applications ───────────────────────────────────────────── */

async function createLogin(opts: { email: string; password: string; name: string; phone?: string | null; role: Role }) {
  const { data, error } = await db().auth.admin.createUser({
    email: opts.email,
    password: opts.password,
    email_confirm: true,
    user_metadata: { name: opts.name },
  });
  if (error || !data.user) return { error: error?.message ?? "Could not create login." };
  const { error: pErr } = await db().from("profiles").upsert({
    id: data.user.id,
    name: opts.name,
    email: opts.email,
    phone: opts.phone ?? null,
    role: opts.role,
    status: "active",
  });
  if (pErr) return { error: pErr.message };
  return { id: data.user.id };
}

function passwordProblem(p: string) {
  if (p.length < 8 || !/[a-zA-Z]/.test(p) || !/\d/.test(p)) return "Password must be at least 8 characters, with a letter and a number.";
  return null;
}

export async function approveApplication(_: FormState, fd: FormData): Promise<FormState> {
  if (!(await guard(ADMIN))) return DENIED;
  const id = str(fd, "id");
  if (!isUuid(id)) return fail("Invalid application.");
  const { data: app } = await db().from("applications").select("*").eq("id", id).maybeSingle();
  if (!app) return fail("Application not found.");
  if (app.status !== "pending") return fail("This application was already reviewed.");

  const designation = str(fd, "designation", 120) || (app.kind === "member" ? "Member" : "Volunteer");
  const createAccount = bool(fd, "create_login");
  const password = str(fd, "password", 200);
  let userId: string | null = null;

  if (createAccount) {
    if (!app.email) return fail("This applicant gave no email, so a login cannot be created. Untick 'Create login'.");
    const problem = passwordProblem(password);
    if (problem) return fail(problem);
    const login = await createLogin({ email: app.email, password, name: app.name, phone: app.phone, role: "member" });
    if (login.error) return fail(login.error);
    userId = login.id!;
  }

  const { data: member, error } = await db()
    .from("members")
    .insert({
      name: app.name,
      email: app.email,
      phone: app.phone,
      city: app.city,
      designation,
      team: app.kind === "member" ? "member" : "volunteer",
      user_id: userId,
      is_public: false,
    })
    .select("id, code")
    .single();
  if (error) return fail(error.message);

  await db()
    .from("applications")
    .update({ status: "approved", member_id: member.id, reviewed_at: new Date().toISOString() })
    .eq("id", id);
  // The card disappears once approved, so show the result as a banner on the page
  revalidatePath("/", "layout");
  redirect(`/admin/applications?done=${encodeURIComponent(`Approved ${app.name} — member code ${member.code}.${createAccount ? ` Login created for ${app.email}.` : ""}`)}`);
}

export async function declineApplication(_: FormState, fd: FormData): Promise<FormState> {
  if (!(await guard(ADMIN))) return DENIED;
  const id = str(fd, "id");
  if (!isUuid(id)) return fail("Invalid application.");
  const { error } = await db()
    .from("applications")
    .update({ status: "declined", reviewed_at: new Date().toISOString() })
    .eq("id", id)
    .eq("status", "pending");
  if (error) return fail(error.message);
  revalidatePath("/", "layout");
  redirect(`/admin/applications?done=${encodeURIComponent("Application declined.")}`);
}

/* ─── Donations ──────────────────────────────────────────────── */

export async function saveDonation(_: FormState, fd: FormData): Promise<FormState> {
  const me = await guard(ADMIN);
  if (!me) return DENIED;
  const amount = num(fd, "amount");
  const donor = str(fd, "donor_name", 150);
  const email = str(fd, "email", 200).toLowerCase();
  const pan = str(fd, "pan", 10).toUpperCase();
  const phone = str(fd, "phone", 20);
  const campaign = str(fd, "campaign_id");
  if (donor.length < 2) return fail("Donor name is required.");
  if (!amount || amount <= 0) return fail("Enter an amount greater than zero.");
  if (email && !isEmail(email)) return fail("Please enter a valid email address.");
  if (phone && !isPhone(phone)) return fail("Please enter a valid phone number.");
  if (pan && !isPan(pan)) return fail("Donor PAN should look like ABCDE1234F.");
  const row: Record<string, unknown> = {
    donor_name: donor,
    email: email || null,
    phone: phone || null,
    pan: pan || null,
    address: opt(fd, "address", 500),
    city: opt(fd, "city", 120),
    amount,
    campaign_id: isUuid(campaign) ? campaign : null,
    mode: oneOf(fd, "mode", ["UPI", "CASH", "BANK", "CHEQUE", "OTHER"] as const, "UPI"),
    reference: opt(fd, "reference", 120),
    donated_on: str(fd, "donated_on", 10) || new Date().toISOString().slice(0, 10),
    is_80g: bool(fd, "is_80g"),
    anonymous: bool(fd, "anonymous"),
    show_publicly: bool(fd, "show_publicly"),
    note: opt(fd, "note", 1000),
  };
  if (!str(fd, "id")) row.created_by = me.id;
  const r = await save("donations", fd, row);
  if (r.error) return fail(r.error);
  return done(r.updated ? "Donation updated." : "Donation recorded. The receipt is ready to download.");
}

export async function setDonationStatus(_: FormState, fd: FormData): Promise<FormState> {
  if (!(await guard(ADMIN))) return DENIED;
  const id = str(fd, "id");
  if (!isUuid(id)) return fail("Invalid record.");
  const status = oneOf(fd, "status", ["paid", "refunded"] as const, "paid");
  const { error } = await db().from("donations").update({ status }).eq("id", id);
  if (error) return fail(error.message);
  return done(status === "refunded" ? "Marked as refunded." : "Marked as paid.");
}

/* ─── Campaigns ──────────────────────────────────────────────── */

export async function saveCampaign(_: FormState, fd: FormData): Promise<FormState> {
  if (!(await guard(ADMIN))) return DENIED;
  const img = await fileOrUrl(fd, "image_url", { folder: "campaigns" });
  if (img.error) return fail(img.error);
  const title = str(fd, "title", 150);
  if (title.length < 3) return fail("Title is required.");
  const id = str(fd, "id");
  const row: Record<string, unknown> = {
    title,
    location: opt(fd, "location", 150),
    goal: num(fd, "goal"),
    image_url: img.url,
    summary: opt(fd, "summary", 600),
    story: long(fd, "story"),
    is_active: bool(fd, "is_active"),
    sort_order: num(fd, "sort_order") ?? 100,
  };
  if (!id) row.slug = `${slugify(title) || "campaign"}-${Math.random().toString(36).slice(2, 6)}`;
  const r = await save("campaigns", fd, row);
  if (r.error) return fail(r.error);
  return done(r.updated ? "Campaign updated." : "Campaign created.");
}
export const deleteCampaign = async (_: FormState, fd: FormData) => remove("campaigns", fd, ADMIN);

/* ─── Events ─────────────────────────────────────────────────── */

export async function saveEvent(_: FormState, fd: FormData): Promise<FormState> {
  if (!(await guard(STAFF))) return DENIED;
  const img = await fileOrUrl(fd, "image_url", { folder: "events" });
  if (img.error) return fail(img.error);
  const title = str(fd, "title", 150);
  const when = fromDateTimeInput(str(fd, "starts_at", 20));
  if (title.length < 3) return fail("Title is required.");
  if (!when) return fail("Date and time are required.");
  const r = await save("events", fd, {
    title,
    starts_at: when,
    location: opt(fd, "location", 200),
    image_url: img.url,
    summary: opt(fd, "summary", 600),
    details: long(fd, "details"),
    status: oneOf(fd, "status", ["upcoming", "held", "cancelled"] as const, "upcoming"),
  });
  if (r.error) return fail(r.error);
  return done(r.updated ? "Event updated." : "Event added.");
}
export const deleteEvent = async (_: FormState, fd: FormData) => remove("events", fd, STAFF);

/* ─── News ───────────────────────────────────────────────────── */

export async function saveNews(_: FormState, fd: FormData): Promise<FormState> {
  if (!(await guard(STAFF))) return DENIED;
  const img = await fileOrUrl(fd, "image_url", { folder: "news" });
  if (img.error) return fail(img.error);
  const title = str(fd, "title", 200);
  if (title.length < 3) return fail("Title is required.");
  const r = await save("news", fd, {
    title,
    category: str(fd, "category", 60) || "Update",
    published_at: fromDateTimeInput(str(fd, "published_at", 20)) ?? new Date().toISOString(),
    image_url: img.url,
    excerpt: opt(fd, "excerpt", 600),
    body: long(fd, "body"),
    is_published: bool(fd, "is_published"),
  });
  if (r.error) return fail(r.error);
  return done(r.updated ? "Update saved." : "Update published.");
}
export const deleteNews = async (_: FormState, fd: FormData) => remove("news", fd, STAFF);

/* ─── Gallery ────────────────────────────────────────────────── */

export async function saveGallery(_: FormState, fd: FormData): Promise<FormState> {
  if (!(await guard(STAFF))) return DENIED;
  const kind = oneOf(fd, "kind", ["photo", "video"] as const, "photo");
  const img = await fileOrUrl(fd, "image_url", { folder: "gallery", maxMb: 8 });
  if (img.error) return fail(img.error);
  const title = str(fd, "title", 150);
  const youtube = opt(fd, "youtube_url", 300);
  if (title.length < 2) return fail("Title is required.");
  if (kind === "photo" && !img.url) return fail("Upload a photo or paste an image link.");
  if (kind === "video" && !youtube) return fail("Paste a YouTube link for the video.");
  const r = await save("gallery", fd, {
    title,
    album: opt(fd, "album", 80),
    kind,
    image_url: img.url,
    youtube_url: youtube,
    is_published: bool(fd, "is_published"),
  });
  if (r.error) return fail(r.error);
  return done(r.updated ? "Gallery item updated." : "Added to gallery.");
}
export const deleteGallery = async (_: FormState, fd: FormData) => remove("gallery", fd, STAFF);

/* ─── Stories & partners ─────────────────────────────────────── */

export async function saveStory(_: FormState, fd: FormData): Promise<FormState> {
  if (!(await guard(ADMIN))) return DENIED;
  const quote = str(fd, "quote", 1500);
  const person = str(fd, "person", 120);
  if (quote.length < 5 || person.length < 2) return fail("Quote and person are required.");
  const r = await save("stories", fd, { quote, person, context: opt(fd, "context", 200), is_published: bool(fd, "is_published") });
  if (r.error) return fail(r.error);
  return done("Story saved.");
}
export const deleteStory = async (_: FormState, fd: FormData) => remove("stories", fd, ADMIN);

export async function savePartner(_: FormState, fd: FormData): Promise<FormState> {
  if (!(await guard(ADMIN))) return DENIED;
  const name = str(fd, "name", 150);
  const url = str(fd, "url", 300);
  if (name.length < 2) return fail("Partner name is required.");
  if (url && !/^https?:\/\//i.test(url)) return fail("Website must start with https://");
  const r = await save("partners", fd, { name, url: url || null, sort_order: num(fd, "sort_order") ?? 100 });
  if (r.error) return fail(r.error);
  return done("Partner saved.");
}
export const deletePartner = async (_: FormState, fd: FormData) => remove("partners", fd, ADMIN);

/* ─── Documents ──────────────────────────────────────────────── */

export async function saveDocument(_: FormState, fd: FormData): Promise<FormState> {
  if (!(await guard(ADMIN))) return DENIED;
  const file = await fileOrUrl(fd, "file_url", { folder: "documents", allowPdf: true, maxMb: 10 });
  if (file.error) return fail(file.error);
  const title = str(fd, "title", 200);
  if (title.length < 3) return fail("Title is required.");
  if (!file.url) return fail("Upload a file or paste a link.");
  const r = await save("documents", fd, {
    title,
    category: str(fd, "category", 60) || "Certification",
    year: opt(fd, "year", 10),
    file_url: file.url,
    summary: opt(fd, "summary", 600),
  });
  if (r.error) return fail(r.error);
  return done(r.updated ? "Document updated." : "Document published.");
}
export const deleteDocument = async (_: FormState, fd: FormData) => remove("documents", fd, ADMIN);

/* ─── Messages ───────────────────────────────────────────────── */

export async function toggleMessageRead(_: FormState, fd: FormData): Promise<FormState> {
  if (!(await guard(STAFF))) return DENIED;
  const id = str(fd, "id");
  if (!isUuid(id)) return fail("Invalid message.");
  const { error } = await db().from("messages").update({ is_read: bool(fd, "is_read") }).eq("id", id);
  if (error) return fail(error.message);
  return done("Updated.");
}
export const deleteMessage = async (_: FormState, fd: FormData) => remove("messages", fd, ADMIN);

/* ─── Accounts ───────────────────────────────────────────────── */

export async function createAccount(_: FormState, fd: FormData): Promise<FormState> {
  if (!(await guard(ADMIN))) return DENIED;
  const name = str(fd, "name", 120);
  const email = str(fd, "email", 200).toLowerCase();
  const phone = str(fd, "phone", 20);
  const password = str(fd, "password", 200);
  const role = oneOf(fd, "role", ["admin", "coordinator", "member"] as const, "member");
  if (name.length < 2) return fail("Name is required.");
  if (!isEmail(email)) return fail("Please enter a valid email address.");
  if (phone && !isPhone(phone)) return fail("Please enter a valid phone number.");
  const problem = passwordProblem(password);
  if (problem) return fail(problem);
  const login = await createLogin({ email, password, name, phone: phone || null, role });
  if (login.error) return fail(login.error);
  // Link to an existing member record with the same email, if any
  await db().from("members").update({ user_id: login.id }).eq("email", email).is("user_id", null);
  return done(`Account created for ${email}.`);
}

export async function updateAccount(_: FormState, fd: FormData): Promise<FormState> {
  const me = await guard(ADMIN);
  if (!me) return DENIED;
  const id = str(fd, "id");
  if (!isUuid(id)) return fail("Invalid account.");
  const role = oneOf(fd, "role", ["admin", "coordinator", "member"] as const, "member");
  const status = oneOf(fd, "status", ["active", "suspended"] as const, "active");
  const password = str(fd, "password", 200);
  if (id === me.id && (role !== "admin" || status !== "active")) {
    return fail("You cannot remove your own admin access. Ask another admin.");
  }
  if (password) {
    const problem = passwordProblem(password);
    if (problem) return fail(problem);
    const { error } = await db().auth.admin.updateUserById(id, { password });
    if (error) return fail(error.message);
  }
  const phone = str(fd, "phone", 20);
  if (phone && !isPhone(phone)) return fail("Please enter a valid phone number.");
  const { error } = await db()
    .from("profiles")
    .update({ name: str(fd, "name", 120), role, status, phone: phone || null })
    .eq("id", id);
  if (error) return fail(error.message);
  return done(password ? "Account updated and password reset." : "Account updated.");
}
