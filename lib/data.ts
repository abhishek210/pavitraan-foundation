import "server-only";
import { cache } from "react";
import { supabaseConfigured } from "@/lib/env";
import { db } from "@/lib/supabase/admin";
import { defaultSettings } from "@/data/site";
import type {
  Campaign, DocumentItem, Donation, EventItem, GalleryItem, Member, NewsItem, Partner, Settings, Story,
} from "@/lib/types";

/** Settings from the database, falling back to data/site.ts for anything empty */
export const getSettings = cache(async (): Promise<Settings> => {
  if (!supabaseConfigured) return defaultSettings;
  const { data } = await db().from("settings").select("*").eq("id", 1).maybeSingle();
  if (!data) return defaultSettings;
  const merged = { ...defaultSettings } as Record<string, unknown>;
  for (const [k, v] of Object.entries(data)) {
    if (k in defaultSettings && v !== null && v !== "") merged[k] = v;
  }
  return merged as Settings;
});

/** Founders shown before the database is set up */
const fallbackLeaders: Member[] = [
  ["Pawan Yadav", "President"],
  ["Vikas Yadav", "Vice President"],
  ["Sunil Prajapati", "Secretary"],
].map(([name, designation], i) => ({
  id: `f${i}`, code: "", user_id: null, name, email: null, phone: null, designation, team: "leadership",
  status: "active", city: "Gorakhpur", state: "Uttar Pradesh", blood_group: null, dob: null, joined_on: "",
  valid_until: null, address: null, photo_url: null, is_public: true, sort_order: i, created_at: "",
}));

export async function getPublicMembers(): Promise<Member[]> {
  if (!supabaseConfigured) return fallbackLeaders;
  const { data } = await db()
    .from("members")
    .select("*")
    .eq("is_public", true)
    .eq("status", "active")
    .order("sort_order")
    .order("joined_on");
  return (data as Member[]) ?? [];
}

async function raisedByCampaign(): Promise<Map<string, number>> {
  const { data } = await db().from("donations").select("campaign_id, amount").eq("status", "paid");
  const m = new Map<string, number>();
  for (const d of data ?? []) if (d.campaign_id) m.set(d.campaign_id, (m.get(d.campaign_id) ?? 0) + Number(d.amount));
  return m;
}

export async function getCampaigns(activeOnly = true): Promise<Campaign[]> {
  if (!supabaseConfigured) return [];
  let q = db().from("campaigns").select("*").order("sort_order").order("created_at", { ascending: false });
  if (activeOnly) q = q.eq("is_active", true);
  const [{ data }, raised] = await Promise.all([q, raisedByCampaign()]);
  return ((data as Campaign[]) ?? []).map((c) => ({ ...c, raised: raised.get(c.id) ?? 0 }));
}

export async function getCampaign(slug: string): Promise<Campaign | null> {
  if (!supabaseConfigured) return null;
  const { data } = await db().from("campaigns").select("*").eq("slug", slug).maybeSingle();
  if (!data) return null;
  const raised = await raisedByCampaign();
  return { ...(data as Campaign), raised: raised.get(data.id) ?? 0 };
}

export async function getEvents(): Promise<EventItem[]> {
  if (!supabaseConfigured) return [];
  const { data } = await db().from("events").select("*").order("starts_at", { ascending: false });
  return (data as EventItem[]) ?? [];
}

export async function getUpcomingEvents(limit = 4): Promise<EventItem[]> {
  if (!supabaseConfigured) return [];
  const { data } = await db()
    .from("events")
    .select("*")
    .eq("status", "upcoming")
    .gte("starts_at", new Date(Date.now() - 6 * 3600 * 1000).toISOString())
    .order("starts_at")
    .limit(limit);
  return (data as EventItem[]) ?? [];
}

export async function getNews(limit?: number): Promise<NewsItem[]> {
  if (!supabaseConfigured) return [];
  let q = db().from("news").select("*").eq("is_published", true).order("published_at", { ascending: false });
  if (limit) q = q.limit(limit);
  const { data } = await q;
  return (data as NewsItem[]) ?? [];
}

export async function getNewsItem(id: string): Promise<NewsItem | null> {
  if (!supabaseConfigured || !/^[0-9a-f-]{36}$/i.test(id)) return null;
  const { data } = await db().from("news").select("*").eq("id", id).eq("is_published", true).maybeSingle();
  return (data as NewsItem) ?? null;
}

export async function getEvent(id: string): Promise<EventItem | null> {
  if (!supabaseConfigured || !/^[0-9a-f-]{36}$/i.test(id)) return null;
  const { data } = await db().from("events").select("*").eq("id", id).maybeSingle();
  return (data as EventItem) ?? null;
}

export async function getGallery(): Promise<GalleryItem[]> {
  if (!supabaseConfigured) return [];
  const { data } = await db().from("gallery").select("*").eq("is_published", true).order("created_at", { ascending: false });
  return (data as GalleryItem[]) ?? [];
}

export async function getStories(): Promise<Story[]> {
  if (!supabaseConfigured) return [];
  const { data } = await db().from("stories").select("*").eq("is_published", true).order("created_at", { ascending: false });
  return (data as Story[]) ?? [];
}

export async function getPartners(): Promise<Partner[]> {
  if (!supabaseConfigured) return [];
  const { data } = await db().from("partners").select("*").order("sort_order").order("name");
  return (data as Partner[]) ?? [];
}

export async function getDocuments(): Promise<DocumentItem[]> {
  if (!supabaseConfigured) return [];
  const { data } = await db().from("documents").select("*").order("created_at", { ascending: false });
  return (data as DocumentItem[]) ?? [];
}

/** Donors who chose to be listed publicly (amounts are shown only for non-anonymous gifts) */
export async function getPublicSupporters(limit = 12) {
  if (!supabaseConfigured) return [];
  const { data } = await db()
    .from("donations")
    .select("donor_name, city, amount, anonymous, donated_on")
    .eq("status", "paid")
    .eq("show_publicly", true)
    .order("donated_on", { ascending: false })
    .limit(limit);
  return (data ?? []).map((d) => ({
    name: d.anonymous ? "A well-wisher" : (d.donor_name as string),
    city: d.anonymous ? null : (d.city as string | null),
    amount: Number(d.amount),
  }));
}

/** Real totals for the home page (hidden when there is nothing to show yet) */
export async function getPublicStats() {
  if (!supabaseConfigured) return null;
  const [don, mem, ev] = await Promise.all([
    db().from("donations").select("amount").eq("status", "paid"),
    db().from("members").select("id", { count: "exact", head: true }).eq("status", "active"),
    db().from("events").select("id", { count: "exact", head: true }).neq("status", "cancelled"),
  ]);
  const gifts = don.data?.length ?? 0;
  const raised = (don.data ?? []).reduce((s, d) => s + Number(d.amount), 0);
  return { raised, gifts, members: mem.count ?? 0, events: ev.count ?? 0 };
}

export async function getDonationsByEmail(email: string): Promise<Donation[]> {
  const { data } = await db()
    .from("donations")
    .select("*, campaigns(title)")
    .eq("email", email.trim().toLowerCase())
    .order("donated_on", { ascending: false });
  return (data as Donation[]) ?? [];
}
