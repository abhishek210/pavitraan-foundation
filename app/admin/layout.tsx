import type { Metadata } from "next";
import { Workspace, type NavItem } from "@/components/Workspace";
import { requireRole } from "@/lib/auth";
import { db } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Workspace | Pavitraan Foundation", robots: { index: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const me = await requireRole(["admin", "coordinator"]);
  const isAdmin = me.role === "admin";
  const [apps, msgs] = await Promise.all([
    db().from("applications").select("id", { count: "exact", head: true }).eq("status", "pending"),
    db().from("messages").select("id", { count: "exact", head: true }).eq("is_read", false),
  ]);

  const nav: (NavItem & { admin?: boolean })[] = [
    { href: "/admin", label: "Overview" },
    { href: "/admin/donations", label: "Donations" },
    { href: "/admin/members", label: "Members" },
    { href: "/admin/applications", label: "Applications", badge: apps.count ?? 0 },
    { href: "/admin/campaigns", label: "Campaigns", admin: true },
    { href: "/admin/events", label: "Events" },
    { href: "/admin/news", label: "News" },
    { href: "/admin/gallery", label: "Gallery" },
    { href: "/admin/content", label: "Stories & partners", admin: true },
    { href: "/admin/documents", label: "Documents", admin: true },
    { href: "/admin/messages", label: "Messages", badge: msgs.count ?? 0 },
    { href: "/admin/accounts", label: "Accounts", admin: true },
    { href: "/admin/settings", label: "Settings", admin: true },
  ];

  return (
    <Workspace
      title={isAdmin ? "Admin workspace" : "Coordinator workspace"}
      nav={nav.filter((n) => isAdmin || !n.admin)}
      userName={me.name || me.email}
      roleLabel={isAdmin ? "Admin" : "Coordinator"}
    >
      {children}
    </Workspace>
  );
}
