import type { LeadRecord } from "../types";

function escapeCsvCell(value: unknown): string {
  const str = String(value ?? "");
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function exportLeadsToCsv(leads: LeadRecord[], filename = "leads-export.csv"): void {
  const headers = ["ID", "Name", "Email", "Company", "Source Reason", "Message", "Created At"];
  const rows = leads.map((lead) =>
    [
      lead.id,
      lead.name ?? "",
      lead.email,
      lead.company ?? "",
      lead.source_reason,
      lead.message ?? "",
      lead.created_at,
    ]
      .map(escapeCsvCell)
      .join(",")
  );
  const csv = [headers.join(","), ...rows].join("\r\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
