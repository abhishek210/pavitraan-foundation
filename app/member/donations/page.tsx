import { Card, PageTitle } from "@/components/Workspace";
import { PdfLink, Pill, Table, Td } from "@/components/admin-ui";
import { requireRole } from "@/lib/auth";
import { getDonationsByEmail } from "@/lib/data";
import { fmtDate, inr } from "@/lib/format";

export default async function MyDonations() {
  const me = await requireRole(["member"]);
  const list = await getDonationsByEmail(me.email);
  return (
    <>
      <PageTitle>My donations</PageTitle>
      {list.length === 0 ? (
        <Card><p className="text-muted">No donations are recorded with your login email ({me.email}) yet. Thank you for considering a gift!</p></Card>
      ) : (
        <Table head={["Receipt", "Date", "Amount", "Towards", "Status", ""]}>
          {list.map((d) => (
            <tr key={d.id}>
              <Td className="font-semibold">{d.receipt_no}</Td>
              <Td>{fmtDate(d.donated_on)}</Td>
              <Td className="font-semibold">{inr(d.amount, { decimals: true })}</Td>
              <Td>{d.campaigns?.title ?? "General fund"}</Td>
              <Td><Pill tone={d.status === "paid" ? "green" : "red"}>{d.status}</Pill></Td>
              <Td><PdfLink href={`/api/pdf/receipt/${d.id}`}>Receipt</PdfLink></Td>
            </tr>
          ))}
        </Table>
      )}
    </>
  );
}
