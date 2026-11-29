import { ChangePasswordForm, MyProfileForm } from "@/components/AdminForms";
import { PageTitle } from "@/components/Workspace";
import { requireRole } from "@/lib/auth";
import { db } from "@/lib/supabase/admin";
import type { Member } from "@/lib/types";

export default async function MyProfile() {
  const me = await requireRole(["member"]);
  const { data } = await db().from("members").select("*").eq("user_id", me.id).maybeSingle();
  return (
    <>
      <PageTitle>Profile & password</PageTitle>
      <div className="grid gap-6 lg:grid-cols-2">
        {data && <MyProfileForm m={data as Member} />}
        <ChangePasswordForm />
      </div>
    </>
  );
}
