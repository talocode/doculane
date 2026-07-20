import XLSX from 'xlsx';
import { ExcelData } from '../types.js';

export type { ExcelData };

export async function readExcel(filePath: string): Promise<ExcelData> {
  const workbook = XLSX.readFile(filePath);
  const sheets = workbook.SheetNames.map(name => {
    const sheet = workbook.Sheets[name];
    const data = XLSX.utils.sheet_to_json<unknown[]>(sheet, { header: 1 });
    const headers = data.length > 0 ? data[0].map(String) : undefined;
    return { name, data, headers };
  });
  return { sheets };
}

export async function writeExcel(filePath: string, data: ExcelData): Promise<void> {
  const workbook = XLSX.utils.book_new();
  for (const sheet of data.sheets) {
    const ws = XLSX.utils.aoa_to_sheet(sheet.data);
    XLSX.utils.book_append_sheet(workbook, ws, sheet.name);
  }
  XLSX.writeFile(workbook, filePath);
}

export function getExcelInfo(filePath: string): Record<string, unknown> {
  const workbook = XLSX.readFile(filePath);
  return {
    sheetCount: workbook.SheetNames.length,
    sheets: workbook.SheetNames,
    type: 'excel'
  };
}
