import type { Metadata } from "next";
import { Workspace } from "@/components/Workspace";
import { requireRole } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Member workspace | Pavitraan Foundation", robots: { index: false } };

export default async function MemberLayout({ children }: { children: React.ReactNode }) {
  const me = await requireRole(["member"]);
  return (
    <Workspace
      title="Member workspace"
      nav={[
        { href: "/member", label: "My record" },
        { href: "/member/donations", label: "My donations" },
        { href: "/member/profile", label: "Profile & password" },
      ]}
      userName={me.name || me.email}
      roleLabel="Member"
    >
      {children}
    </Workspace>
  );
}
