import { describe, it, before, after } from 'node:test';
import assert from 'node:assert';
import { DocuLaneClient } from '../src/sdk/index.js';
import { readExcel, writeExcel } from '../src/services/excel.js';
import { readWord, writeWord } from '../src/services/word.js';
import { readPowerPoint, writePowerPoint } from '../src/services/powerpoint.js';
import { existsSync, unlinkSync, mkdirSync } from 'fs';
import { join } from 'path';

const client = new DocuLaneClient();
const testDir = '/tmp/doculane-test';

describe('DocuLane', () => {
  before(() => {
    if (!existsSync(testDir)) {
      mkdirSync(testDir, { recursive: true });
    }
  });

  after(() => {
    // Cleanup test files
    const files = ['test.xlsx', 'test.docx', 'test.pptx'];
    files.forEach(f => {
      const path = join(testDir, f);
      if (existsSync(path)) unlinkSync(path);
    });
  });

  describe('Excel', () => {
    it('should write and read Excel file', async () => {
      const filePath = join(testDir, 'test.xlsx');
      const testData = {
        sheets: [{
          name: 'Sheet1',
          data: [['Name', 'Age'], ['Alice', 30], ['Bob', 25]],
          headers: ['Name', 'Age']
        }]
      };

      await writeExcel(filePath, testData);
      const result = await readExcel(filePath);

      assert.strictEqual(result.sheets.length, 1);
      assert.strictEqual(result.sheets[0].name, 'Sheet1');
      assert.deepStrictEqual(result.sheets[0].headers, ['Name', 'Age']);
    });
  });

  describe('Word', () => {
    it('should write Word file', async () => {
      const filePath = join(testDir, 'test.docx');
      const testData = {
        content: 'Hello World\nSecond paragraph',
        paragraphs: ['Hello World', 'Second paragraph']
      };

      await writeWord(filePath, testData);
      assert.ok(existsSync(filePath));
    });
  });

  describe('PowerPoint', () => {
    it('should write PowerPoint file', async () => {
      const filePath = join(testDir, 'test.pptx');
      const testData = {
        slides: [{
          index: 0,
          title: 'Test Slide',
          content: ['Point 1', 'Point 2']
        }]
      };

      await writePowerPoint(filePath, testData);
      assert.ok(existsSync(filePath));
    });
  });

  describe('Client', () => {
    it('should check health', async () => {
      const health = await client.health();
      assert.strictEqual(health.status, 'ok');
      assert.strictEqual(health.provider, 'local');
    });

    it('should get capabilities', async () => {
      const caps = await client.getCapabilities();
      assert.deepStrictEqual(caps.supportedTypes, ['word', 'excel', 'powerpoint']);
      assert.ok(caps.features.includes('read'));
      assert.ok(caps.features.includes('write'));
    });

    it('should get pricing', async () => {
      const pricing = await client.getPricing();
      assert.ok(Array.isArray(pricing));
      assert.strictEqual(pricing.length, 3);
    });
  });
});
