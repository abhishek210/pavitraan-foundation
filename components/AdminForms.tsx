"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ActionForm, Checkbox, FileOrUrl, Input, Select, Submit, Textarea } from "./forms";
import * as A from "@/app/actions/admin";
import { changePassword, updateMyProfile } from "@/app/actions/account";
import { toDateInput, toDateTimeInput } from "@/lib/format";
import type {
  Campaign, DocumentItem, Donation, EventItem, GalleryItem, Member, NewsItem, Partner, Profile, Settings, Story,
} from "@/lib/types";

const grid = "grid gap-4 sm:grid-cols-2";
const box = "space-y-4 rounded-2xl bg-white p-5 ring-1 ring-brand/10 sm:p-6";

function FormHead({ editing, newTitle, editTitle, cancelHref }: { editing: boolean; newTitle: string; editTitle: string; cancelHref: string }) {
  const router = useRouter();
  return (
    <div className="flex items-center justify-between">
      <h2 className="text-lg font-bold text-brand">{editing ? editTitle : newTitle}</h2>
      {editing && (
        <button type="button" onClick={() => router.push(cancelHref)} className="text-sm font-semibold text-muted underline">
          Cancel edit
        </button>
      )}
    </div>
  );
}

/** After saving an edit, go back to the "new" form */
function useDoneEditing(href: string, editing: boolean) {
  const router = useRouter();
  return () => editing && router.push(href);
}

/* ─── Donations ──────────────────────────────────────────────── */
export function DonationForm({ d, campaigns }: { d?: Donation | null; campaigns: Campaign[] }) {
  const editing = !!d;
  return (
    <ActionForm action={A.saveDonation} resetOnSuccess={!editing} onSuccess={useDoneEditing("/admin/donations", editing)} className={box}>
      <FormHead editing={editing} newTitle="Record a donation" editTitle={`Edit ${d?.receipt_no}`} cancelHref="/admin/donations" />
      <p className="-mt-2 text-sm text-muted">For UPI, cash, cheque or bank gifts. A numbered receipt is generated automatically.</p>
      {d && <input type="hidden" name="id" value={d.id} />}
      <div className={grid}>
        <Input label="Donor name" name="donor_name" required defaultValue={d?.donor_name} />
        <Input label="Amount (₹)" name="amount" type="number" min="1" step="0.01" required defaultValue={d?.amount} />
        <Input label="Phone" name="phone" type="tel" defaultValue={d?.phone ?? ""} />
        <Input label="Email" name="email" type="email" defaultValue={d?.email ?? ""} hint="Members see gifts made with their login email." />
        <Input label="Donor PAN" name="pan" defaultValue={d?.pan ?? ""} hint="Needed for 80G-style receipts." className="uppercase" />
        <Input label="City" name="city" defaultValue={d?.city ?? ""} />
      </div>
      <Textarea label="Address" name="address" rows={2} defaultValue={d?.address ?? ""} />
      <div className={grid}>
        <Select
          label="Mode"
          name="mode"
          defaultValue={d?.mode ?? "UPI"}
          options={[
            { value: "UPI", label: "UPI" },
            { value: "CASH", label: "Cash" },
            { value: "BANK", label: "Bank transfer" },
            { value: "CHEQUE", label: "Cheque" },
            { value: "OTHER", label: "Other" },
          ]}
        />
        <Input label="UPI / transaction reference" name="reference" defaultValue={d?.reference ?? ""} />
        <Input label="Date received" name="donated_on" type="date" defaultValue={toDateInput(d?.donated_on) || new Date().toISOString().slice(0, 10)} />
        <Select
          label="Campaign"
          name="campaign_id"
          defaultValue={d?.campaign_id ?? ""}
          options={[{ value: "", label: "General fund" }, ...campaigns.map((c) => ({ value: c.id, label: c.title }))]}
        />
      </div>
      <Textarea label="Internal note" name="note" rows={2} defaultValue={d?.note ?? ""} />
      <div className="space-y-2">
        <Checkbox label="80G-style receipt" name="is_80g" defaultChecked={d ? d.is_80g : true} hint="Prints the tax exemption details on the receipt (if turned on in Settings)." />
        <Checkbox label="Show on website supporters list" name="show_publicly" defaultChecked={d?.show_publicly} />
        <Checkbox label="Anonymous (shown as 'A well-wisher')" name="anonymous" defaultChecked={d?.anonymous} />
      </div>
      <Submit>{editing ? "Save changes" : "Save receipt"}</Submit>
    </ActionForm>
  );
}

/* ─── Members ────────────────────────────────────────────────── */
export function MemberForm({ m }: { m?: Member | null }) {
  const editing = !!m;
  return (
    <ActionForm action={A.saveMember} resetOnSuccess={!editing} onSuccess={useDoneEditing("/admin/members", editing)} className={box}>
      <FormHead editing={editing} newTitle="New member" editTitle={`Edit ${m?.code}`} cancelHref="/admin/members" />
      {m && <input type="hidden" name="id" value={m.id} />}
      <div className={grid}>
        <Input label="Name" name="name" required defaultValue={m?.name} />
        <Input label="Designation" name="designation" defaultValue={m?.designation ?? "Volunteer"} hint="e.g. President, Field volunteer" />
        <Select
          label="Team"
          name="team"
          defaultValue={m?.team ?? "volunteer"}
          options={[
            { value: "leadership", label: "Leadership / management" },
            { value: "member", label: "Member" },
            { value: "volunteer", label: "Volunteer" },
          ]}
        />
        <Select label="Status" name="status" defaultValue={m?.status ?? "active"} options={[{ value: "active", label: "Active" }, { value: "inactive", label: "Inactive" }]} />
        <Input label="Phone" name="phone" type="tel" defaultValue={m?.phone ?? ""} />
        <Input label="Email" name="email" type="email" defaultValue={m?.email ?? ""} />
        <Input label="City" name="city" defaultValue={m?.city ?? ""} />
        <Input label="State" name="state" defaultValue={m?.state ?? "Uttar Pradesh"} />
        <Input label="Blood group" name="blood_group" defaultValue={m?.blood_group ?? ""} />
        <Input label="Date of birth" name="dob" type="date" defaultValue={toDateInput(m?.dob)} />
        <Input label="Joined on" name="joined_on" type="date" defaultValue={toDateInput(m?.joined_on) || new Date().toISOString().slice(0, 10)} />
        <Input label="ID card valid until" name="valid_until" type="date" defaultValue={toDateInput(m?.valid_until)} />
      </div>
      <Textarea label="Address" name="address" rows={2} defaultValue={m?.address ?? ""} />
      <FileOrUrl label="Photo" name="photo_url" defaultValue={m?.photo_url} hint="Square photos look best. Max 5 MB." />
      <div className={grid}>
        <Input label="Sort order" name="sort_order" type="number" defaultValue={m?.sort_order ?? 100} hint="Lower numbers show first." />
        <div className="pt-7">
          <Checkbox label="Show on the public website" name="is_public" defaultChecked={m ? m.is_public : true} />
        </div>
      </div>
      <Submit>{editing ? "Save changes" : "Save member"}</Submit>
    </ActionForm>
  );
}

/* ─── Applications ───────────────────────────────────────────── */
export function ApproveForm({ id, kind, hasEmail }: { id: string; kind: string; hasEmail: boolean }) {
  const [login, setLogin] = useState(hasEmail);
  return (
    <ActionForm action={A.approveApplication} className="mt-3 space-y-3 rounded-xl bg-cream p-4">
      <input type="hidden" name="id" value={id} />
      <Input label="Designation" name="designation" defaultValue={kind === "member" ? "Member" : "Volunteer"} />
      <label className="flex items-center gap-2 text-sm font-medium">
        <input type="checkbox" name="create_login" checked={login} disabled={!hasEmail} onChange={(e) => setLogin(e.target.checked)} className="h-4 w-4 accent-[#1f4d3a]" />
        Create a member login {hasEmail ? "" : "(no email given)"}
      </label>
      {login && <Input label="Initial password" name="password" type="text" required minLength={8} hint="At least 8 characters with a letter and a number. Share it with them privately." />}
      <Submit>Approve{login ? " and create login" : ""}</Submit>
    </ActionForm>
  );
}

/* ─── Campaigns ──────────────────────────────────────────────── */
export function CampaignForm({ c }: { c?: Campaign | null }) {
  const editing = !!c;
  return (
    <ActionForm action={A.saveCampaign} resetOnSuccess={!editing} onSuccess={useDoneEditing("/admin/campaigns", editing)} className={box}>
      <FormHead editing={editing} newTitle="New campaign" editTitle="Edit campaign" cancelHref="/admin/campaigns" />
      {c && <input type="hidden" name="id" value={c.id} />}
      <div className={grid}>
        <Input label="Title" name="title" required defaultValue={c?.title} />
        <Input label="Location" name="location" defaultValue={c?.location ?? ""} />
        <Input label="Goal (₹, optional)" name="goal" type="number" min="0" defaultValue={c?.goal ?? ""} />
        <Input label="Sort order" name="sort_order" type="number" defaultValue={c?.sort_order ?? 100} />
      </div>
      <FileOrUrl label="Image" name="image_url" defaultValue={c?.image_url} />
      <Textarea label="Summary" name="summary" rows={2} defaultValue={c?.summary ?? ""} />
      <Textarea label="Story" name="story" rows={6} defaultValue={c?.story ?? ""} hint="Leave a blank line between paragraphs." />
      <Checkbox label="Open (shown on website)" name="is_active" defaultChecked={c ? c.is_active : true} />
      <Submit>{editing ? "Save changes" : "Create campaign"}</Submit>
    </ActionForm>
  );
}

/* ─── Events ─────────────────────────────────────────────────── */
export function EventForm({ e }: { e?: EventItem | null }) {
  const editing = !!e;
  return (
    <ActionForm action={A.saveEvent} resetOnSuccess={!editing} onSuccess={useDoneEditing("/admin/events", editing)} className={box}>
      <FormHead editing={editing} newTitle="New event" editTitle="Edit event" cancelHref="/admin/events" />
      {e && <input type="hidden" name="id" value={e.id} />}
      <div className={grid}>
        <Input label="Title" name="title" required defaultValue={e?.title} />
        <Input label="When (IST)" name="starts_at" type="datetime-local" required defaultValue={toDateTimeInput(e?.starts_at)} />
        <Input label="Location" name="location" defaultValue={e?.location ?? ""} />
        <Select
          label="Status"
          name="status"
          defaultValue={e?.status ?? "upcoming"}
          options={[{ value: "upcoming", label: "Upcoming" }, { value: "held", label: "Held" }, { value: "cancelled", label: "Cancelled" }]}
        />
      </div>
      <FileOrUrl label="Image" name="image_url" defaultValue={e?.image_url} />
      <Textarea label="Summary" name="summary" rows={2} defaultValue={e?.summary ?? ""} />
      <Textarea label="Details" name="details" rows={5} defaultValue={e?.details ?? ""} />
      <Submit>{editing ? "Save changes" : "Add event"}</Submit>
    </ActionForm>
  );
}

/* ─── News ───────────────────────────────────────────────────── */
export function NewsForm({ n }: { n?: NewsItem | null }) {
  const editing = !!n;
  return (
    <ActionForm action={A.saveNews} resetOnSuccess={!editing} onSuccess={useDoneEditing("/admin/news", editing)} className={box}>
      <FormHead editing={editing} newTitle="New update" editTitle="Edit update" cancelHref="/admin/news" />
      {n && <input type="hidden" name="id" value={n.id} />}
      <div className={grid}>
        <Input label="Title" name="title" required defaultValue={n?.title} className="sm:col-span-2" />
        <Input label="Category" name="category" defaultValue={n?.category ?? "Update"} hint="e.g. Animal care, Relief, Update" />
        <Input label="Published at (IST)" name="published_at" type="datetime-local" defaultValue={toDateTimeInput(n?.published_at)} hint="Leave empty for now." />
      </div>
      <FileOrUrl label="Image" name="image_url" defaultValue={n?.image_url} />
      <Textarea label="Excerpt" name="excerpt" rows={2} defaultValue={n?.excerpt ?? ""} />
      <Textarea label="Body" name="body" rows={8} defaultValue={n?.body ?? ""} hint="Leave a blank line between paragraphs." />
      <Checkbox label="Published" name="is_published" defaultChecked={n ? n.is_published : true} />
      <Submit>{editing ? "Save changes" : "Publish"}</Submit>
    </ActionForm>
  );
}

/* ─── Gallery ────────────────────────────────────────────────── */
export function GalleryForm({ g }: { g?: GalleryItem | null }) {
  const editing = !!g;
  const [kind, setKind] = useState(g?.kind ?? "photo");
  return (
    <ActionForm action={A.saveGallery} resetOnSuccess={!editing} onSuccess={useDoneEditing("/admin/gallery", editing)} className={box}>
      <FormHead editing={editing} newTitle="Add a photo or video" editTitle="Edit gallery item" cancelHref="/admin/gallery" />
      {g && <input type="hidden" name="id" value={g.id} />}
      <div className={grid}>
        <Input label="Title" name="title" required defaultValue={g?.title} />
        <Input label="Album" name="album" defaultValue={g?.album ?? ""} />
        <Select
          label="Kind"
          name="kind"
          value={kind}
          onChange={(ev) => setKind(ev.target.value as "photo" | "video")}
          options={[{ value: "photo", label: "Photo" }, { value: "video", label: "YouTube video" }]}
        />
      </div>
      {kind === "photo" ? (
        <FileOrUrl label="Photo" name="image_url" defaultValue={g?.image_url} hint="Max 8 MB." />
      ) : (
        <Input label="YouTube link" name="youtube_url" defaultValue={g?.youtube_url ?? ""} placeholder="https://www.youtube.com/watch?v=…" />
      )}
      <Checkbox label="Published" name="is_published" defaultChecked={g ? g.is_published : true} />
      <Submit>{editing ? "Save changes" : "Add to gallery"}</Submit>
    </ActionForm>
  );
}

/* ─── Stories & partners ─────────────────────────────────────── */
export function StoryForm({ s }: { s?: Story | null }) {
  const editing = !!s;
  return (
    <ActionForm action={A.saveStory} resetOnSuccess={!editing} onSuccess={useDoneEditing("/admin/content", editing)} className={box}>
      <FormHead editing={editing} newTitle="New story" editTitle="Edit story" cancelHref="/admin/content" />
      <p className="-mt-2 text-sm text-muted">Only real words from real people, with their permission.</p>
      {s && <input type="hidden" name="id" value={s.id} />}
      <Textarea label="Quote" name="quote" rows={3} required defaultValue={s?.quote} />
      <div className={grid}>
        <Input label="Person" name="person" required defaultValue={s?.person} />
        <Input label="Context" name="context" defaultValue={s?.context ?? ""} hint="e.g. Volunteer, Chauri Chaura" />
      </div>
      <Checkbox label="Published" name="is_published" defaultChecked={s ? s.is_published : true} />
      <Submit>{editing ? "Save changes" : "Add story"}</Submit>
    </ActionForm>
  );
}

export function PartnerForm({ p }: { p?: Partner | null }) {
  const editing = !!p;
  return (
    <ActionForm action={A.savePartner} resetOnSuccess={!editing} onSuccess={useDoneEditing("/admin/content", editing)} className={box}>
      <FormHead editing={editing} newTitle="Add partner" editTitle="Edit partner" cancelHref="/admin/content" />
      {p && <input type="hidden" name="id" value={p.id} />}
      <div className={grid}>
        <Input label="Name" name="name" required defaultValue={p?.name} />
        <Input label="Website (optional)" name="url" defaultValue={p?.url ?? ""} />
        <Input label="Sort order" name="sort_order" type="number" defaultValue={p?.sort_order ?? 100} />
      </div>
      <Submit>{editing ? "Save changes" : "Add partner"}</Submit>
    </ActionForm>
  );
}

/* ─── Documents ──────────────────────────────────────────────── */
export function DocumentForm({ d }: { d?: DocumentItem | null }) {
  const editing = !!d;
  return (
    <ActionForm action={A.saveDocument} resetOnSuccess={!editing} onSuccess={useDoneEditing("/admin/documents", editing)} className={box}>
      <FormHead editing={editing} newTitle="Publish a file" editTitle="Edit document" cancelHref="/admin/documents" />
      <p className="-mt-2 text-sm text-muted">Files here are public. Do not upload anything with private details.</p>
      {d && <input type="hidden" name="id" value={d.id} />}
      <div className={grid}>
        <Input label="Title" name="title" required defaultValue={d?.title} />
        <Select
          label="Category"
          name="category"
          defaultValue={d?.category ?? "Certification"}
          options={["Certification", "Annual report", "Financials", "Policy", "Other"].map((v) => ({ value: v, label: v }))}
        />
        <Input label="Year" name="year" defaultValue={d?.year ?? String(new Date().getFullYear())} />
      </div>
      <FileOrUrl label="File (PDF or image)" name="file_url" accept="application/pdf,image/*" defaultValue={d?.file_url} hint="Max 10 MB." />
      <Textarea label="Summary" name="summary" rows={2} defaultValue={d?.summary ?? ""} />
      <Submit>{editing ? "Save changes" : "Save document"}</Submit>
    </ActionForm>
  );
}

/* ─── Accounts ───────────────────────────────────────────────── */
const roleOptions = [
  { value: "member", label: "Member" },
  { value: "coordinator", label: "Coordinator" },
  { value: "admin", label: "Admin" },
];

export function NewAccountForm() {
  return (
    <ActionForm action={A.createAccount} resetOnSuccess className={box}>
      <h2 className="text-lg font-bold text-brand">New account</h2>
      <div className={grid}>
        <Input label="Name" name="name" required />
        <Input label="Email" name="email" type="email" required />
        <Input label="Phone" name="phone" type="tel" />
        <Input label="Password" name="password" type="text" required minLength={8} hint="Share privately. They can change it after signing in." />
        <Select label="Role" name="role" defaultValue="member" options={roleOptions} />
      </div>
      <Submit>Create account</Submit>
    </ActionForm>
  );
}

export function AccountRow({ p, isMe }: { p: Profile; isMe: boolean }) {
  return (
    <ActionForm action={A.updateAccount} className="rounded-2xl bg-white p-4 ring-1 ring-brand/10">
      <input type="hidden" name="id" value={p.id} />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.2fr_1.5fr_1fr_1fr_1fr_auto] lg:items-end">
        <Input label="Name" name="name" defaultValue={p.name} />
        <Input label="Email" name="email_ro" defaultValue={p.email} disabled />
        <Select label="Role" name="role" defaultValue={p.role} options={roleOptions} disabled={isMe} />
        <Select label="Status" name="status" defaultValue={p.status} options={[{ value: "active", label: "Active" }, { value: "suspended", label: "Suspended" }]} disabled={isMe} />
        <Input label="New password" name="password" type="text" placeholder="Leave blank to keep" />
        <Submit>Update</Submit>
      </div>
      {isMe && (
        <>
          <input type="hidden" name="role" value={p.role} />
          <input type="hidden" name="status" value={p.status} />
          <p className="mt-2 text-xs text-muted">This is you — another admin must change your role or status.</p>
        </>
      )}
      <input type="hidden" name="phone" value={p.phone ?? ""} />
    </ActionForm>
  );
}

/* ─── Settings ───────────────────────────────────────────────── */
export function SettingsForm({ st }: { st: Settings }) {
  const t = (k: keyof Settings) => (st[k] as string) ?? "";
  return (
    <ActionForm action={A.saveSettings} className="space-y-6">
      <section className={box}>
        <h2 className="text-lg font-bold text-brand">Organisation</h2>
        <div className={grid}>
          <Input label="Organisation name" name="org_name" defaultValue={t("org_name")} />
          <Input label="Established year" name="established_year" defaultValue={t("established_year")} />
        </div>
        <Input label="Tagline" name="tagline" defaultValue={t("tagline")} />
        <Textarea label="Short about (one or two lines)" name="short_about" rows={2} defaultValue={t("short_about")} />
        <Textarea label="About page (Why we started)" name="about" rows={8} defaultValue={t("about")} hint="Leave a blank line between paragraphs." />
      </section>
      <section className={box}>
        <h2 className="text-lg font-bold text-brand">Contact</h2>
        <div className={grid}>
          <Input label="Public phone" name="phone" defaultValue={t("phone")} />
          <Input label="WhatsApp number (with 91)" name="whatsapp" defaultValue={t("whatsapp")} />
          <Input label="Email" name="email" type="email" defaultValue={t("email")} />
        </div>
        <Textarea label="Office address" name="address" rows={2} defaultValue={t("address")} />
      </section>
      <section className={box}>
        <h2 className="text-lg font-bold text-brand">Donations</h2>
        <Input label="UPI ID" name="upi_id" defaultValue={t("upi_id")} />
        <FileOrUrl label="UPI QR image" name="upi_qr_url" defaultValue={t("upi_qr_url")} />
      </section>
      <section className={box}>
        <h2 className="text-lg font-bold text-brand">Registration & receipts</h2>
        <div className={grid}>
          <Input label="NGO PAN" name="pan" defaultValue={t("pan")} />
          <Input label="Registration number (trust/society)" name="reg_number" defaultValue={t("reg_number")} />
          <Input label="80G Unique Registration No. (URN)" name="urn_80g" defaultValue={t("urn_80g")} />
          <Input label="80G approval date" name="approval_80g_date" defaultValue={t("approval_80g_date")} />
          <Input label="80G validity" name="approval_80g_validity" defaultValue={t("approval_80g_validity")} />
          <Input label="12A number" name="reg_12a" defaultValue={t("reg_12a")} />
          <Input label="NGO DARPAN ID" name="darpan" defaultValue={t("darpan")} />
          <Input label="Signatory name" name="signatory_name" defaultValue={t("signatory_name")} />
          <Input label="Signatory title" name="signatory_title" defaultValue={t("signatory_title")} />
        </div>
        <Textarea label="Tax note printed on receipts" name="receipt_note" rows={4} defaultValue={t("receipt_note")} hint="Please confirm this wording with your CA." />
        <Checkbox label="Print tax exemption details on receipts" name="show_80g" defaultChecked={st.show_80g} />
      </section>
      <section className={box}>
        <h2 className="text-lg font-bold text-brand">Social media</h2>
        <div className={grid}>
          <Input label="Facebook URL" name="facebook" defaultValue={t("facebook")} />
          <Input label="Instagram URL" name="instagram" defaultValue={t("instagram")} />
          <Input label="YouTube URL" name="youtube" defaultValue={t("youtube")} />
          <Input label="X (Twitter) URL" name="x" defaultValue={t("x")} />
        </div>
      </section>
      <Submit className="w-full sm:w-auto">Save settings</Submit>
    </ActionForm>
  );
}

/* ─── Own account ────────────────────────────────────────────── */
export function ChangePasswordForm() {
  return (
    <ActionForm action={changePassword} resetOnSuccess className={box}>
      <h2 className="text-lg font-bold text-brand">Change password</h2>
      <Input label="Current password" name="current" type="password" required autoComplete="current-password" />
      <Input label="New password" name="next" type="password" required minLength={8} autoComplete="new-password" hint="At least 8 characters, with a letter and a number." />
      <Submit>Update password</Submit>
    </ActionForm>
  );
}

export function MyProfileForm({ m }: { m: Member }) {
  return (
    <ActionForm action={updateMyProfile} className={box}>
      <h2 className="text-lg font-bold text-brand">Contact details</h2>
      <p className="-mt-2 text-sm text-muted">{m.code} · {m.designation}. To change your name or designation, contact the office.</p>
      <div className={grid}>
        <Input label="Phone" name="phone" type="tel" defaultValue={m.phone ?? ""} />
        <Input label="Blood group" name="blood_group" defaultValue={m.blood_group ?? ""} />
        <Input label="City" name="city" defaultValue={m.city ?? ""} />
        <Input label="State" name="state" defaultValue={m.state ?? ""} />
      </div>
      <Textarea label="Address" name="address" rows={2} defaultValue={m.address ?? ""} />
      <Submit>Save profile</Submit>
    </ActionForm>
  );
}
