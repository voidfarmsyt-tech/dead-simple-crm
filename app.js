const contacts = [{ name: "Ada Lovelace", email: "ada@example.com", phone: "+44 20 0000 0001", company: "Analytical Engines", notes: "Prefers email." }];
export const csvCell = (value) => `"${String(value ?? "").replaceAll('"', '""')}"`;
export const contactsToCsv = (rows) => ["Name,Email,Phone,Company,Notes", ...rows.map(({name,email,phone,company,notes}) => [name,email,phone,company,notes].map(csvCell).join(","))].join("\r\n");
function render(rows) { document.querySelector("#contacts").replaceChildren(...rows.map((contact) => { const row = document.createElement("tr"); [contact.name,contact.email,contact.phone,contact.company,contact.notes].forEach((value) => { const cell = document.createElement("td"); cell.textContent = value; row.append(cell); }); return row; })); }
if (typeof document !== "undefined") {
  render(contacts);
  document.querySelector("#export-contacts").addEventListener("click", () => { const blob = new Blob([contactsToCsv(contacts)], {type:"text/csv;charset=utf-8"}); const url = URL.createObjectURL(blob); const link = Object.assign(document.createElement("a"), {href:url,download:"contacts.csv"}); link.click(); URL.revokeObjectURL(url); document.querySelector("#export-status").textContent = `Exported ${contacts.length} contacts.`; });
}
