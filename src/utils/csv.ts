import Papa from 'papaparse';
import { Row, ColumnDef } from '../types';

export function parseCsvFile(file: File): Promise<{ data: any[]; errors: any[] }> {
  return new Promise((res, rej) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete(results) {
        res({ data: results.data as any[], errors: results.errors });
      },
      error(err) {
        rej(err);
      }
    });
  });
}

export function exportCsv(rows: Row[], columns: ColumnDef[], filename = 'export.csv') {
  const visibleCols = columns.filter(c => c.visible);
  const header = visibleCols.map(c => c.label);
  const keys = visibleCols.map(c => c.key);
  const csvRows = rows.map(r => keys.map(k => (r[k] ?? '')).join(','));
  const csv = [header.join(','), ...csvRows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
