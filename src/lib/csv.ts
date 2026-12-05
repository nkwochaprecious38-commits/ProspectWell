export function parseCsv(text: string): string[][] {
  const rows: string[][] = []; let row: string[] = [], cur = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) { if (ch === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch; }
    else if (ch === '"') q = true;
    else if (ch === ",") { row.push(cur); cur = ""; }
    else if (ch === "\n" || ch === "\r") { if (ch === "\r" && text[i + 1] === "\n") i++; row.push(cur); cur = ""; if (row.some((c) => c.trim())) rows.push(row); row = []; }
    else cur += ch;
  }
  row.push(cur); if (row.some((c) => c.trim())) rows.push(row);
  return rows;
}
const ALIAS: Record<string, string> = { firstname: "first_name", first: "first_name", lastname: "last_name", last: "last_name", surname: "last_name", email: "email", emailaddress: "email", phone: "phone", mobile: "phone", jobtitle: "title", title: "title", company: "company", organization: "company", industry: "industry", country: "country", linkedin: "linkedin", linkedinurl: "linkedin" };
export function csvToContacts(text: string) {
  const [head, ...body] = parseCsv(text); if (!head) return { rows: [], skipped: 0 };
  const keys = head.map((h) => ALIAS[h.toLowerCase().replace(/[^a-z]/g, "")] ?? "");
  let skipped = 0; const rows: Record<string, string>[] = [];
  for (const r of body) {
    const o: Record<string, string> = {}; keys.forEach((k, i) => { if (k && r[i]?.trim()) o[k] = r[i].trim(); });
    if (!o.first_name) { skipped++; continue; } rows.push(o);
  }
  return { rows, skipped };
}
