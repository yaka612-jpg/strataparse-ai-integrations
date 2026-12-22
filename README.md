<p align="center">
  <img src="./assets/strataparse-logo.png" alt="StrataParse Labs" width="100" />
</p>

<h1 align="center">StrataParse Labs — MCP Server &amp; Free n8n Templates</h1>

<p align="center">
  Simple, pay-as-you-go AI tools for marketers and e-commerce sellers.<br/>
  <a href="https://yaka612-jpg.github.io/strataparse-ai-integrations/">Website</a> · <a href="https://apify.com/strataparse">Apify Store</a> · <a href="https://registry.modelcontextprotocol.io/v0.1/servers?search=strataparse">Official MCP Registry</a>
</p>

<p align="center">
  <a href="https://glama.ai/mcp/servers/yaka612-jpg/strataparse-ai-integrations"><img src="https://glama.ai/mcp/servers/yaka612-jpg/strataparse-ai-integrations/badges/score.svg" alt="StrataParse MCP server on Glama" /></a>
  <a href="https://glama.ai/mcp/connectors/run.cloud.geo-ocr-mcp-hub/strata-parse-ai-brand-tracker-and-1688-image-to-shopify-mcp"><img src="https://glama.ai/mcp/connectors/run.cloud.geo-ocr-mcp-hub/strata-parse-ai-brand-tracker-and-1688-image-to-shopify-mcp/badges/score.svg" alt="StrataParse MCP connector on Glama" /></a>
  <br/>
  <a href="https://mcpservers.org/servers/yaka612-jpg/strataparse-ai-integrations"><img src="https://mcpservers.org/badge.svg" alt="Listed on mcpservers.org" height="20" /></a>
</p>

> Browse tool schemas, check quality scores on [Glama](https://glama.ai/mcp/servers/yaka612-jpg/strataparse-ai-integrations), or test live online with [MCP Inspector](https://glama.ai/mcp/inspector).

---

## Tools Included

1. **`audit_ai_brand_visibility`** ([Apify Actor](https://apify.com/strataparse/geo-citation-sov-mcp))  
   Check how **ChatGPT, Perplexity &amp; Google AI** rank your brand vs. competitors, and find broken `404` links in AI answers to replace (`~$0.48` per 100 checks).

2. **`normalize_1688_spec_images_to_shopify`** ([Apify Actor](https://apify.com/strataparse/cn-spec-ocr-shopify-mcp))  
   Read Chinese size charts inside 1688/Taobao product images (`cm` to `inches`), check US/EU trademark risks, and output clean English Shopify JSON (`~$1.30` per 100 products).

---

## Option A: Remote MCP Server (Zero Install — Cursor, Claude, Glama)

Connect directly to our hosted Streamable-HTTP MCP endpoint (`https://geo-ocr-mcp-hub.cloud.run/mcp`) with a free token from [console.apify.com/settings/integrations](https://console.apify.com/settings/integrations):

```json
{
  "mcpServers": {
    "strataparse": {
      "url": "https://geo-ocr-mcp-hub.cloud.run/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_API_TOKEN"
      }
    }
  }
}
```

## Option B: Local Open-Source `stdio` MCP Server (Claude Desktop / Docker)

```json
{
  "mcpServers": {
    "strataparse": {
      "command": "npx",
      "args": ["-y", "github:yaka612-jpg/strataparse-ai-integrations"],
      "env": {
        "APIFY_API_TOKEN": "YOUR_APIFY_API_TOKEN"
      }
    }
  }
}
```

---

## 1-Click n8n Templates

In **n8n**, click **Workflows → `...` → Import from URL**:
- **Weekly AI Brand Ranking &amp; 404 Link Finder**:  
  `https://raw.githubusercontent.com/yaka612-jpg/strataparse-ai-integrations/main/n8n-workflows/1-geo-ai-visibility-broken-citation-hijacker.json`
- **1688 / Taobao Image OCR to Shopify**:  
  `https://raw.githubusercontent.com/yaka612-jpg/strataparse-ai-integrations/main/n8n-workflows/2-1688-to-shopify-spec-ocr-compliance-pipeline.json`

---

## License
MIT © [StrataParse Labs](https://apify.com/strataparse)
