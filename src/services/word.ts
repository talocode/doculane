import { Document, Packer, Paragraph, TextRun } from 'docx';
import { readFileSync, writeFileSync } from 'fs';
import { WordData } from '../types.js';

export type { WordData };

export async function readWord(filePath: string): Promise<WordData> {
  const content = readFileSync(filePath, 'utf-8');
  const paragraphs = content.split('\n').filter(p => p.trim());
  return {
    content,
    paragraphs,
    metadata: {
      title: filePath.split('/').pop()?.replace('.docx', '')
    }
  };
}

export async function writeWord(filePath: string, data: WordData): Promise<void> {
  const doc = new Document({
    sections: [{
      properties: {},
      children: data.paragraphs.map(p => 
        new Paragraph({
          children: [new TextRun(p)]
        })
      )
    }]
  });
  const buffer = await Packer.toBuffer(doc);
  writeFileSync(filePath, buffer);
}

export function getWordInfo(filePath: string): Record<string, unknown> {
  return {
    type: 'word',
    path: filePath
  };
}
