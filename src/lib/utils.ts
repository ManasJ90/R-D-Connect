import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Convert JSON array to CSV string
export function jsonToCsv(items: Record<string, any>[]): string {
  if (!items || items.length === 0) return '';
  const headers = Object.keys(items[0]);
  const csvRows = [
    headers.join(','),
    ...items.map(row => 
      headers.map(fieldName => {
        let val = row[fieldName];
        if (Array.isArray(val)) val = val.join('; ');
        if (typeof val === 'object' && val !== null) val = JSON.stringify(val);
        const escaped = ('' + (val ?? '')).replace(/"/g, '""');
        return `"${escaped}"`;
      }).join(',')
    )
  ];
  return csvRows.join('\r\n');
}

// Trigger client-side file download
export function downloadFile(content: string, fileName: string, contentType: string = 'text/csv;charset=utf-8;') {
  const blob = new Blob([content], { type: contentType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', fileName);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// Simple CSV parser
export function parseCsv(text: string): Record<string, string>[] {
  const lines = text.split(/\r?\n/).filter(line => line.trim().length > 0);
  if (lines.length < 2) return [];

  // Parse header
  const headers = lines[0].split(',').map(h => h.trim().replace(/^["']|["']$/g, ''));
  const results: Record<string, string>[] = [];

  for (let i = 1; i < lines.length; i++) {
    const rawValues = lines[i].split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);
    const obj: Record<string, string> = {};
    headers.forEach((h, idx) => {
      let v = rawValues[idx] ? rawValues[idx].trim() : '';
      v = v.replace(/^"|"$/g, '').replace(/""/g, '"');
      obj[h] = v;
    });
    results.push(obj);
  }

  return results;
}

// Trigger browser print dialog styled for printable export
export function triggerPrint() {
  if (typeof window !== 'undefined') {
    window.print();
  }
}
