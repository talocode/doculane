#!/usr/bin/env node
import { Command } from 'commander';
import { DocuLaneClient } from '../sdk/index.js';
import { readExcel, writeExcel, getExcelInfo } from '../services/excel.js';
import { readWord, writeWord, getWordInfo } from '../services/word.js';
import { readPowerPoint, writePowerPoint, getPowerPointInfo } from '../services/powerpoint.js';

const program = new Command();
const client = new DocuLaneClient();

program
  .name('doculane')
  .description('Office document CLI for agents')
  .version('0.1.0');

program
  .command('read')
  .description('Read an Office document')
  .argument('<file>', 'Path to document')
  .action(async (file) => {
    try {
      const data = await client.read(file);
      console.log(JSON.stringify(data, null, 2));
    } catch (error) {
      console.error(`Error reading file: ${error}`);
      process.exit(1);
    }
  });

program
  .command('write')
  .description('Write an Office document')
  .argument('<file>', 'Path to document')
  .argument('<data>', 'JSON data to write')
  .action(async (file, dataStr) => {
    try {
      const data = JSON.parse(dataStr);
      await client.write(file, data);
      console.log(`Written to ${file}`);
    } catch (error) {
      console.error(`Error writing file: ${error}`);
      process.exit(1);
    }
  });

program
  .command('info')
  .description('Get document info')
  .argument('<file>', 'Path to document')
  .action(async (file) => {
    try {
      const info = await client.getInfo(file);
      console.log(JSON.stringify(info, null, 2));
    } catch (error) {
      console.error(`Error getting info: ${error}`);
      process.exit(1);
    }
  });

program
  .command('health')
  .description('Check DocuLane health')
  .action(async () => {
    const health = await client.health();
    console.log(JSON.stringify(health, null, 2));
  });

program
  .command('capabilities')
  .description('Get DocuLane capabilities')
  .action(async () => {
    const caps = await client.getCapabilities();
    console.log(JSON.stringify(caps, null, 2));
  });

program
  .command('pricing')
  .description('Get DocuLane pricing')
  .action(async () => {
    const pricing = await client.getPricing();
    console.log(JSON.stringify(pricing, null, 2));
  });

program.parse();
