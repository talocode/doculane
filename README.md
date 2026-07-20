# DocuLane

**Office document CLI for agents — read, write, and edit Word, Excel, PowerPoint without Office installed.**

[![npm](https://img.shields.io/npm/v/@talocode/doculane)](https://www.npmjs.com/package/@talocode/doculane)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Open-source MCP server, CLI, and SDK that give coding agents direct access to Office documents — Word (.docx), Excel (.xlsx), and PowerPoint (.pptx). No Microsoft Office installation required.

## Why it exists

Agents need to process business documents — reports, spreadsheets, presentations. DocuLane makes this possible without Office licenses or installations:

- **MCP-native** — plug into OpenCode and other agent hosts
- **Local-first** — run the open tool with your own files
- **Hosted path** — sell/meter usage under `/v1/doculane/*`
- **No dependencies** — works without Microsoft Office

Part of [Talocode](https://talocode.site): open tools people trust, hosted power behind them.

## Install

```bash
npm install -g @talocode/doculane
```

Or without install:

```bash
npx @talocode/doculane@latest health
```

Python:

```bash
pip install talocode-doculane
```

## Quickstart

### CLI

```bash
# Read a Word document
doculane read report.docx

# Read an Excel spreadsheet
doculane read data.xlsx

# Read a PowerPoint presentation
doculane read slides.pptx

# Get document info
doculane info report.docx

# Write a new Excel file
doculane write output.xlsx '{"sheets":[{"name":"Sheet1","data":[["Name","Age"],["Alice",30],["Bob",25]]}]}'
```

### MCP (OpenCode)

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "doculane": {
      "type": "local",
      "command": ["npx", "-y", "@talocode/doculane", "mcp"]
    }
  }
}
```

### SDK

```ts
import { DocuLaneClient } from '@talocode/doculane'

const client = new DocuLaneClient()

// Read an Excel file
const excelData = await client.read('report.xlsx')
console.log(excelData.sheets[0].data)

// Write a Word document
await client.write('output.docx', {
  content: 'Hello World',
  paragraphs: ['First paragraph', 'Second paragraph']
})

// Get document info
const info = await client.getInfo('presentation.pptx')
```

## Supported formats

| Format | Extension | Read | Write | Notes |
|--------|-----------|------|-------|-------|
| Word | .docx, .doc | ✅ | ✅ | Text extraction and creation |
| Excel | .xlsx, .xls | ✅ | ✅ | Multi-sheet support |
| PowerPoint | .pptx, .ppt | ✅ | ✅ | Slide management |

## API surface

### Local engine

| Function | Description |
|----------|-------------|
| `readExcel(path)` | Read Excel workbook |
| `writeExcel(path, data)` | Write Excel workbook |
| `readWord(path)` | Read Word document |
| `writeWord(path, data)` | Write Word document |
| `readPowerPoint(path)` | Read PowerPoint |
| `writePowerPoint(path, data)` | Write PowerPoint |
| `getInfo(path)` | Get document metadata |

### Hosted routes (Talocode Cloud)

| Method | Path | Credits |
|--------|------|---------|
| GET | `/v1/doculane/health` | 0 |
| GET | `/v1/doculane/pricing` | 0 |
| GET | `/v1/doculane/capabilities` | 0 |
| POST | `/v1/doculane/read` | 5 |
| POST | `/v1/doculane/write` | 5 |
| POST | `/v1/doculane/info` | 2 |

Auth:

```
Authorization: Bearer $TALOCODE_API_KEY
```

## MCP tools

| Tool | Description |
|------|-------------|
| `doculane_read` | Read Office document |
| `doculane_write` | Write Office document |
| `doculane_info` | Get document metadata |
| `doculane_health` | Health check |
| `doculane_capabilities` | Supported features |

## CLI

```bash
doculane read <file>
doculane write <file> <json-data>
doculane info <file>
doculane health
doculane capabilities
doculane pricing
```

## Architecture

```
Agent (OpenCode / CLI / SDK)
        │
        ▼
   DocuLane
   ┌──────────────────────────┐
   │ MCP · CLI · SDK · HTTP   │
   └────────────┬─────────────┘
                │
     ┌──────────┼──────────┐
     ▼          ▼          ▼
   local      talocode     mock
  (engine)   (hosted)    (offline)
```

## Develop

```bash
git clone https://github.com/talocode/doculane
cd doculane
npm install
npm run build
npm test
npm run mcp
```

## Related packages

| Package | Install |
|---------|---------|
| DocuLane (this package) | `npm i @talocode/doculane` · `pip install talocode-doculane` |
| ContextLane | `pip install contextlane` |
| DevTool | `pip install talocode-devtool` |

## Talocode ecosystem

| Product | Repo | Notes |
|---------|------|-------|
| [DocuLane](https://github.com/talocode/doculane) | `talocode/doculane` | **(this package)** Office document CLI |
| [XSearchLane](https://github.com/talocode/xsearchlane) | `talocode/xsearchlane` | Realtime X search MCP/API |
| [XProLane](https://github.com/talocode/xprolane) | `talocode/xprolane` | X Pro setup & signal dashboard |
| [SearchLane](https://github.com/talocode/searchlane) | `talocode/searchlane` | Agent web search & research |
| [Tera](https://github.com/talocode/tera) | `talocode/tera` | Hosted writing/coding capability API |
| [Codra](https://github.com/talocode/codra) | `talocode/codra` | Coding agent runtime |
| [StackLane](https://github.com/talocode/stacklane) | `talocode/stacklane` | Cloud control plane, keys, wallet |
| [GateLane](https://github.com/talocode/gatelane) | `talocode/gatelane` | Policy / gate tooling |
| [ContextLane](https://github.com/talocode/contextlane) | `talocode/contextlane` | Context infrastructure |
| [ScreenLane](https://github.com/talocode/screenlane) | `talocode/screenlane` | Screen/agent UI tooling |
| [MemoryLane](https://github.com/talocode/memorylane) | `talocode/memorylane` | Memory for agents |
| [Tradia](https://github.com/talocode/tradia) | `talocode/tradia` | Trading tooling |
| [DevTool](https://github.com/talocode/devtool) | `talocode/devtool` | Developer utilities |
| [Agent Browser](https://github.com/talocode/agent-browser) | `talocode/agent-browser` | Browser automation API |
| [InvoiceLane](https://github.com/talocode/invoicelane) | `talocode/invoicelane` | Invoicing |
| [GeoLane](https://github.com/talocode/geolane) | `talocode/geolane` | Geo visibility |
| [ClipLoop](https://github.com/talocode/cliploop) | `talocode/cliploop` | Short-form video loop |

More: [github.com/talocode](https://github.com/talocode) · [talocode.site](https://talocode.site) · [docs.talocode.site](https://docs.talocode.site)

## Links

- GitHub: https://github.com/talocode/doculane
- npm: https://www.npmjs.com/package/@talocode/doculane
- Docs: https://docs.talocode.site
- API base: `https://api.talocode.site`

## License

MIT © Talocode
