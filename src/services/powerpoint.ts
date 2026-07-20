import PptxGenJS from 'pptxgenjs';
import { readFileSync, writeFileSync } from 'fs';
import { PowerPointData } from '../types.js';

export type { PowerPointData };

export async function readPowerPoint(filePath: string): Promise<PowerPointData> {
  const content = readFileSync(filePath, 'utf-8');
  const slides = content.split('\n').filter((s: string) => s.trim()).map((s: string, i: number) => ({
    index: i,
    content: [s]
  }));
  return { slides };
}

export async function writePowerPoint(filePath: string, data: PowerPointData): Promise<void> {
  const pptx = new PptxGenJS();
  for (const slide of data.slides) {
    const pptSlide = pptx.addSlide();
    if (slide.title) {
      pptSlide.addText(slide.title, { x: 1, y: 1, w: 8, h: 1, fontSize: 24, bold: true });
    }
    pptSlide.addText(slide.content.join('\n'), { x: 1, y: 2, w: 8, h: 5 });
  }
  const buffer = await pptx.write({ outputType: 'nodebuffer' }) as Buffer;
  writeFileSync(filePath, buffer);
}

export function getPowerPointInfo(filePath: string): Record<string, unknown> {
  return {
    type: 'powerpoint',
    path: filePath
  };
}
