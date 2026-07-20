import { DocuLaneClient } from '../sdk/index.js';

const client = new DocuLaneClient();

const tools = [
  {
    name: 'doculane_read',
    description: 'Read an Office document (Word, Excel, PowerPoint)',
    inputSchema: {
      type: 'object',
      properties: {
        file: { type: 'string', description: 'Path to the document' }
      },
      required: ['file']
    }
  },
  {
    name: 'doculane_write',
    description: 'Write an Office document',
    inputSchema: {
      type: 'object',
      properties: {
        file: { type: 'string', description: 'Path to the document' },
        data: { type: 'object', description: 'Document data to write' }
      },
      required: ['file', 'data']
    }
  },
  {
    name: 'doculane_info',
    description: 'Get document metadata',
    inputSchema: {
      type: 'object',
      properties: {
        file: { type: 'string', description: 'Path to the document' }
      },
      required: ['file']
    }
  },
  {
    name: 'doculane_health',
    description: 'Health check',
    inputSchema: { type: 'object', properties: {} }
  },
  {
    name: 'doculane_capabilities',
    description: 'Get supported features',
    inputSchema: { type: 'object', properties: {} }
  }
];

async function handleToolCall(name: string, args: Record<string, unknown>) {
  switch (name) {
    case 'doculane_read':
      return await client.read(args.file as string);
    case 'doculane_write':
      await client.write(args.file as string, args.data as any);
      return { success: true };
    case 'doculane_info':
      return await client.getInfo(args.file as string);
    case 'doculane_health':
      return await client.health();
    case 'doculane_capabilities':
      return await client.getCapabilities();
    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

const server = {
  name: 'doculane',
  version: '0.1.0',
  tools,
  handleToolCall
};

export default server;

if (process.argv[1] === import.meta.url) {
  console.log('DocuLane MCP Server');
  console.log('Tools:', tools.map(t => t.name).join(', '));
}
