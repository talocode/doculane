export type DocumentType = 'word' | 'excel' | 'powerpoint';

export interface DocumentInfo {
  type: DocumentType;
  path: string;
  size: number;
  created: Date;
  modified: Date;
  metadata?: Record<string, unknown>;
}

export interface DocuLaneOptions {
  apiKey?: string;
  baseUrl?: string;
  provider?: 'local' | 'talocode' | 'mock';
}

export interface ExcelData {
  sheets: Array<{
    name: string;
    data: unknown[][];
    headers?: string[];
  }>;
}

export interface WordData {
  content: string;
  paragraphs: string[];
  metadata?: {
    title?: string;
    author?: string;
    created?: Date;
  };
}

export interface PowerPointData {
  slides: Array<{
    index: number;
    title?: string;
    content: string[];
    notes?: string;
  }>;
  metadata?: {
    title?: string;
    author?: string;
  };
}
