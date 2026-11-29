import { SettingsForm } from "@/components/AdminForms";
import { PageTitle } from "@/components/Workspace";
import { requireRole } from "@/lib/auth";
import { getSettings } from "@/lib/data";

export default async function SettingsAdmin() {
  await requireRole(["admin"]);
  const st = await getSettings();
  return (
    <>
      <PageTitle>Settings</PageTitle>
      <p className="mb-6 text-muted">These details appear on the website, receipts, ID cards and certificates.</p>
      <SettingsForm st={st} />
    </>
  );
}
