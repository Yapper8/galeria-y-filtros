export interface CsvRecord {
  [key: string]: string;
}

function escapeCsvField(value: string): string {
  const needsQuotes = /[",\n\r]/.test(value);
  const escaped = value.replace(/"/g, '""');
  return needsQuotes ? `"${escaped}"` : escaped;
}

export function exportToCsv(headers: string[], rows: CsvRecord[]): string {
  const headerLine = headers.map(escapeCsvField).join(',');
  const bodyLines = rows.map((row) =>
    headers.map((key) => escapeCsvField(row[key] ?? '')).join(',')
  );
  return [headerLine, ...bodyLines].join('\n');
}

function parseCsvLine(line: string): string[] {
  const fields: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"' && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        current += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      fields.push(current);
      current = '';
    } else {
      current += ch;
    }
  }
  fields.push(current);
  return fields;
}

export function importFromCsv(csvText: string): CsvRecord[] {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trimEnd())
    .filter((l) => l.length > 0);

  if (lines.length < 2) return [];
  const headers = parseCsvLine(lines[0]);
  const records: CsvRecord[] = [];

  for (let i = 1; i < lines.length; i += 1) {
    const values = parseCsvLine(lines[i]);
    const record: CsvRecord = {};
    for (let j = 0; j < headers.length; j += 1) {
      record[headers[j]] = values[j] ?? '';
    }
    records.push(record);
  }
  return records;
}
