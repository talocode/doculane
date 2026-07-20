import { readExcel, writeExcel, getExcelInfo } from '../services/excel.js';
import { readWord, writeWord, getWordInfo } from '../services/word.js';
import { readPowerPoint, writePowerPoint, getPowerPointInfo } from '../services/powerpoint.js';
import { DocumentType, ExcelData, WordData, PowerPointData } from '../types.js';

export class DocuLaneClient {
  private apiKey?: string;
  private baseUrl?: string;

  constructor(options: { apiKey?: string; baseUrl?: string } = {}) {
    this.apiKey = options.apiKey || process.env.TALOCODE_API_KEY;
    this.baseUrl = options.baseUrl || process.env.TALOCODE_BASE_URL || 'https://api.talocode.site';
  }

  async read(filePath: string): Promise<ExcelData | WordData | PowerPointData> {
    const ext = filePath.split('.').pop()?.toLowerCase();
    if (ext === 'xlsx' || ext === 'xls') {
      return readExcel(filePath);
    } else if (ext === 'docx' || ext === 'doc') {
      return readWord(filePath);
    } else if (ext === 'pptx' || ext === 'ppt') {
      return readPowerPoint(filePath);
    }
    throw new Error(`Unsupported file type: ${ext}`);
  }

  async write(filePath: string, data: ExcelData | WordData | PowerPointData): Promise<void> {
    const ext = filePath.split('.').pop()?.toLowerCase();
    if (ext === 'xlsx' || ext === 'xls') {
      return writeExcel(filePath, data as ExcelData);
    } else if (ext === 'docx' || ext === 'doc') {
      return writeWord(filePath, data as WordData);
    } else if (ext === 'pptx' || ext === 'ppt') {
      return writePowerPoint(filePath, data as PowerPointData);
    }
    throw new Error(`Unsupported file type: ${ext}`);
  }

  async getInfo(filePath: string): Promise<Record<string, unknown>> {
    const ext = filePath.split('.').pop()?.toLowerCase();
    if (ext === 'xlsx' || ext === 'xls') {
      return getExcelInfo(filePath);
    } else if (ext === 'docx' || ext === 'doc') {
      return getWordInfo(filePath);
    } else if (ext === 'pptx' || ext === 'ppt') {
      return getPowerPointInfo(filePath);
    }
    throw new Error(`Unsupported file type: ${ext}`);
  }

  async health(): Promise<{ status: string; provider: string }> {
    return { status: 'ok', provider: 'local' };
  }

  async getCapabilities(): Promise<{ supportedTypes: DocumentType[]; features: string[] }> {
    return {
      supportedTypes: ['word', 'excel', 'powerpoint'],
      features: ['read', 'write', 'info', 'convert']
    };
  }

  async getPricing(): Promise<{ feature: string; credits: number }[]> {
    return [
      { feature: 'read', credits: 0 },
      { feature: 'write', credits: 0 },
      { feature: 'info', credits: 0 }
    ];
  }
}

export default DocuLaneClient;
