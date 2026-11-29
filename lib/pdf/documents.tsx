import "server-only";
import { Document, Image, Page, StyleSheet, Text, View, renderToBuffer } from "@react-pdf/renderer";
import QRCode from "qrcode";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { site } from "@/data/site";
import { amountInWords, fmtDate, initials } from "@/lib/format";
import type { Donation, Member, Settings } from "@/lib/types";

/* Logo is bundled with the PDF routes via outputFileTracingIncludes in next.config.ts */
let logoBuf: Buffer | null = null;
function logo() {
  if (!logoBuf) {
    try {
      logoBuf = readFileSync(join(process.cwd(), "public", "logo-256.png"));
    } catch {
      return null;
    }
  }
  return { data: logoBuf, format: "png" as const };
}

/* Built-in Helvetica has no ₹ glyph, so PDFs print "Rs." */
const rs = (n: number) => "Rs. " + Number(n).toLocaleString("en-IN", { maximumFractionDigits: 2 });

const GREEN = "#1F4D3A";
const GOLD = "#E8A33D";
const INK = "#1C2420";
const MUTED = "#55615A";
const CREAM = "#FBF8F3";

const s = StyleSheet.create({
  page: { padding: 40, fontSize: 10.5, color: INK, fontFamily: "Helvetica", lineHeight: 1.45 },
  band: { backgroundColor: GREEN, color: "white", padding: 18, marginHorizontal: -40, marginTop: -40, marginBottom: 22 },
  org: { fontSize: 18, fontFamily: "Helvetica-Bold", marginBottom: 4 },
  small: { fontSize: 8.5, color: MUTED },
  bandSmall: { fontSize: 8.5, color: "#E6EFE9", marginTop: 2 },
  h1: { fontSize: 16, fontFamily: "Helvetica-Bold", color: GREEN, marginBottom: 10 },
  row: { flexDirection: "row", borderBottomWidth: 0.5, borderBottomColor: "#D9DED9", paddingVertical: 5 },
  label: { width: 140, color: MUTED },
  value: { flex: 1, fontFamily: "Helvetica-Bold" },
  box: { backgroundColor: CREAM, borderWidth: 1, borderColor: "#E5DCCB", padding: 10, marginTop: 14 },
  sign: { marginTop: 36, alignSelf: "flex-end", alignItems: "center", width: 200 },
  signLine: { borderTopWidth: 0.8, borderTopColor: INK, width: 180, marginBottom: 4, marginTop: 30 },
});

function Header({ st }: { st: Settings }) {
  const l = logo();
  return (
    <View style={[s.band, { flexDirection: "row", alignItems: "center" }]}>
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      {l && <Image src={l} style={{ width: 54, height: 54, marginRight: 14, borderRadius: 27 }} />}
      <View style={{ flex: 1 }}>
        <Text style={s.org}>{st.org_name}</Text>
        <Text style={s.bandSmall}>{st.address}</Text>
        <Text style={s.bandSmall}>
          {[st.phone, st.email, st.pan && `PAN: ${st.pan}`].filter(Boolean).join("   |   ")}
        </Text>
      </View>
    </View>
  );
}

function Signature({ st }: { st: Settings }) {
  return (
    <View style={s.sign}>
      <View style={s.signLine} />
      <Text style={{ fontFamily: "Helvetica-Bold" }}>{st.signatory_name}</Text>
      <Text style={s.small}>
        {st.signatory_title}, {st.org_name}
      </Text>
    </View>
  );
}

function Field({ label, value }: { label: string; value?: string | null }) {
  if (!value) return null;
  return (
    <View style={s.row}>
      <Text style={s.label}>{label}</Text>
      <Text style={s.value}>{value}</Text>
    </View>
  );
}

/* ─── Donation receipt ───────────────────────────────────────── */
export async function receiptPdf(st: Settings, d: Donation) {
  const show80g = st.show_80g && d.is_80g && d.status === "paid";
  const modeText = { UPI: "UPI", CASH: "Cash", BANK: "Bank transfer", CHEQUE: "Cheque", OTHER: "Other" }[d.mode];
  return renderToBuffer(
    <Document title={`Receipt ${d.receipt_no}`} author={st.org_name}>
      <Page size="A4" style={s.page}>
        <Header st={st} />
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" }}>
          <Text style={s.h1}>Donation Receipt</Text>
          <View style={{ alignItems: "flex-end" }}>
            <Text style={{ fontFamily: "Helvetica-Bold" }}>{d.receipt_no}</Text>
            <Text style={s.small}>Date: {fmtDate(d.donated_on)}</Text>
          </View>
        </View>

        {d.status === "refunded" && (
          <Text style={{ color: "#B42318", fontFamily: "Helvetica-Bold", marginBottom: 8 }}>
            REFUNDED — this receipt is cancelled.
          </Text>
        )}

        <Text style={{ marginBottom: 10 }}>
          Received with thanks from the donor named below the sum mentioned, as a voluntary donation to {st.org_name}.
        </Text>

        <Field label="Donor name" value={d.donor_name} />
        <Field label="Address" value={[d.address, d.city].filter(Boolean).join(", ")} />
        <Field label="Donor PAN" value={d.pan?.toUpperCase()} />
        <Field label="Email / Phone" value={[d.email, d.phone].filter(Boolean).join("  |  ")} />
        <Field label="Amount" value={rs(d.amount)} />
        <Field label="Amount in words" value={amountInWords(Number(d.amount))} />
        <Field label="Mode of payment" value={modeText} />
        <Field label="Transaction / reference" value={d.reference} />
        <Field label="Towards" value={d.campaigns?.title ?? "General fund"} />

        {show80g && (
          <View style={s.box}>
            <Text style={{ fontFamily: "Helvetica-Bold", color: GREEN, marginBottom: 3 }}>Tax exemption details</Text>
            <Text style={{ fontSize: 9 }}>{st.receipt_note.replace(/₹/g, "Rs. ")}</Text>
            <Text style={{ fontSize: 9, marginTop: 4 }}>
              {[st.pan && `NGO PAN: ${st.pan}`, st.urn_80g && `URN: ${st.urn_80g}`, st.approval_80g_date && `Approval date: ${st.approval_80g_date}`, st.approval_80g_validity && `Valid: ${st.approval_80g_validity}`]
                .filter(Boolean)
                .join("   |   ")}
            </Text>
          </View>
        )}

        <Signature st={st} />

        <Text style={[s.small, { position: "absolute", bottom: 30, left: 40, right: 40, textAlign: "center" }]}>
          This is a computer-generated receipt. Thank you for supporting {st.org_name}.
        </Text>
      </Page>
    </Document>,
  );
}

/* ─── Member ID card ─────────────────────────────────────────── */
export async function idCardPdf(st: Settings, m: Member) {
  const verifyUrl = `${site.url}/verify/${m.code}`;
  const qr = await QRCode.toDataURL(verifyUrl, { margin: 0, width: 240, color: { dark: GREEN } });
  const label = m.team === "leadership" ? "LEADERSHIP" : m.team === "member" ? "MEMBER" : "VOLUNTEER";
  return renderToBuffer(
    <Document title={`ID card ${m.code}`} author={st.org_name}>
      <Page size={[340, 214]} style={{ flexDirection: "row", fontFamily: "Helvetica", color: INK }}>
        <View style={{ width: 110, backgroundColor: GREEN, padding: 12, alignItems: "center", justifyContent: "space-between" }}>
          <View style={{ alignItems: "center" }}>
            {/* eslint-disable-next-line jsx-a11y/alt-text */}
            {logo() && <Image src={logo()!} style={{ width: 34, height: 34, borderRadius: 17, marginBottom: 4 }} />}
            <Text style={{ color: "white", fontSize: 11, fontFamily: "Helvetica-Bold" }}>{label}</Text>
          </View>
          {m.photo_url ? (
            // eslint-disable-next-line jsx-a11y/alt-text
            <Image src={m.photo_url} style={{ width: 58, height: 58, borderRadius: 29, objectFit: "cover" }} />
          ) : (
            <View style={{ width: 58, height: 58, borderRadius: 29, backgroundColor: GOLD, alignItems: "center", justifyContent: "center" }}>
              <Text style={{ fontSize: 20, fontFamily: "Helvetica-Bold", color: GREEN }}>{initials(m.name)}</Text>
            </View>
          )}
          <Text style={{ color: "white", fontSize: 8.5, fontFamily: "Helvetica-Bold" }}>{m.code}</Text>
        </View>
        <View style={{ flex: 1, padding: 14, backgroundColor: "white" }}>
          <Text style={{ fontSize: 8, color: MUTED }}>{st.org_name}</Text>
          <Text style={{ fontSize: 15, fontFamily: "Helvetica-Bold", color: GREEN, marginTop: 4 }}>{m.name}</Text>
          <Text style={{ fontSize: 9, color: "#B7791F", marginBottom: 8 }}>{m.designation}</Text>
          <View style={{ flexDirection: "row" }}>
            <View style={{ flex: 1, fontSize: 7.5 }}>
              {[
                ["City", [m.city, m.state].filter(Boolean).join(", ")],
                ["Blood group", m.blood_group],
                ["Phone", m.phone],
                ["Valid through", m.valid_until ? fmtDate(m.valid_until) : "—"],
              ].map(([k, v]) => (
                <View key={k as string} style={{ marginBottom: 4 }}>
                  <Text style={{ color: MUTED, fontSize: 6.5 }}>{k}</Text>
                  <Text style={{ fontFamily: "Helvetica-Bold" }}>{v || "—"}</Text>
                </View>
              ))}
            </View>
            <View style={{ alignItems: "center" }}>
              {/* eslint-disable-next-line jsx-a11y/alt-text */}
              <Image src={qr} style={{ width: 64, height: 64 }} />
              <Text style={{ fontSize: 5.5, color: MUTED, marginTop: 3 }}>Scan to verify</Text>
            </View>
          </View>
          <Text style={{ fontSize: 5.5, color: MUTED, marginTop: "auto" }}>
            {st.phone} · {site.url.replace(/^https?:\/\//, "")}
          </Text>
        </View>
      </Page>
    </Document>,
  );
}

/* ─── Membership certificate ─────────────────────────────────── */
export async function certificatePdf(st: Settings, m: Member) {
  const role = m.team === "volunteer" ? "Volunteer" : m.team === "leadership" ? "Leadership" : "Member";
  return renderToBuffer(
    <Document title={`Certificate ${m.code}`} author={st.org_name}>
      <Page size="A4" orientation="landscape" style={{ padding: 28, fontFamily: "Helvetica", color: INK }}>
        <View style={{ flex: 1, borderWidth: 3, borderColor: GREEN, padding: 6 }}>
          <View style={{ flex: 1, borderWidth: 1, borderColor: GOLD, padding: 36, alignItems: "center" }}>
            {/* eslint-disable-next-line jsx-a11y/alt-text */}
            {logo() && <Image src={logo()!} style={{ width: 72, height: 72, borderRadius: 36, marginBottom: 10 }} />}
            <Text style={{ fontSize: 11, color: "#B7791F", fontFamily: "Helvetica-Bold", letterSpacing: 3 }}>
              {st.org_name.toUpperCase()}
            </Text>
            <Text style={{ fontSize: 34, color: GREEN, fontFamily: "Helvetica-Bold", marginTop: 12 }}>
              Membership Certificate
            </Text>
            <Text style={{ fontSize: 12, color: MUTED, marginTop: 18 }}>This certifies that</Text>
            <Text style={{ fontSize: 28, fontFamily: "Helvetica-Bold", marginTop: 10 }}>{m.name}</Text>
            <View style={{ width: 260, borderBottomWidth: 1, borderBottomColor: GOLD, marginTop: 6 }} />
            <Text style={{ fontSize: 12.5, marginTop: 18, textAlign: "center", maxWidth: 520, lineHeight: 1.6 }}>
              is recorded as {m.designation} ({role}) of {st.org_name}, member code {m.code}, with effect from{" "}
              {fmtDate(m.joined_on)}.
            </Text>
            <View style={{ flexDirection: "row", justifyContent: "space-between", width: "100%", marginTop: "auto" }}>
              <View>
                <Text style={{ fontSize: 9, color: MUTED }}>Issued on {fmtDate(new Date())}</Text>
                <Text style={{ fontSize: 9, color: MUTED }}>Verify at {site.url.replace(/^https?:\/\//, "")}/verify/{m.code}</Text>
              </View>
              <View style={{ alignItems: "center" }}>
                <View style={{ borderTopWidth: 0.8, borderTopColor: INK, width: 180, marginBottom: 4 }} />
                <Text style={{ fontFamily: "Helvetica-Bold", fontSize: 11 }}>{st.signatory_name}</Text>
                <Text style={{ fontSize: 9, color: MUTED }}>{st.signatory_title}</Text>
              </View>
            </View>
          </View>
        </View>
      </Page>
    </Document>,
  );
}

/* ─── Appointment letter ─────────────────────────────────────── */
export async function appointmentPdf(st: Settings, m: Member) {
  const first = m.name.split(" ")[0];
  return renderToBuffer(
    <Document title={`Appointment letter ${m.code}`} author={st.org_name}>
      <Page size="A4" style={s.page}>
        <Header st={st} />
        <Text>{fmtDate(new Date())}</Text>
        <View style={{ marginTop: 14 }}>
          <Text style={{ fontFamily: "Helvetica-Bold" }}>{m.name}</Text>
          {(m.city || m.state) && <Text>{[m.city, m.state].filter(Boolean).join(", ")}</Text>}
          <Text>Member code: {m.code}</Text>
        </View>
        <Text style={{ fontFamily: "Helvetica-Bold", marginTop: 16 }}>Subject: Appointment as {m.designation}</Text>
        <Text style={{ marginTop: 14 }}>Dear {first},</Text>
        <Text style={{ marginTop: 10 }}>
          {st.org_name} is pleased to confirm your appointment as {m.designation} with effect from {fmtDate(m.joined_on)}.
          You are asked to represent the Foundation with care, keep the personal information of the people and families we
          serve private, and follow the programme plans shared by the office.
        </Text>
        <Text style={{ marginTop: 10 }}>
          This letter records a role in the Foundation. It does not by itself create a salaried employment contract. Any
          honorarium or expense arrangement will be issued as a separate note.
        </Text>
        <Text style={{ marginTop: 10 }}>We thank you for your commitment and look forward to working together.</Text>
        <Text style={{ marginTop: 18 }}>With regards,</Text>
        <Signature st={st} />
      </Page>
    </Document>,
  );
}
