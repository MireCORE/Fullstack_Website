// Spreadsheet formula injection guard: cells starting with = + - @ are prefixed with '.
const csvCell = (value) => {
  const text = String(value ?? "");
  const safe = typeof value === "string" && /^[=+@\-\t\r]/.test(text) ? `'${text}` : text;
  return `"${safe.replaceAll('"', '""')}"`;
};

export function downloadTransactionsCsv(transactions, filename) {
  const columns = ["Title", "Type", "Category", "Amount", "Date"];
  const rows = transactions.map((item) => [item.title, item.type, item.category, item.amount, item.date]);
  const csv = [columns, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
