<p align="center">
  <img src="./assets/strataparse-logo.png" alt="StrataParse Labs" width="110" />
</p>

<h1 align="center">StrataParse Labs — Official MCP Servers, n8n Workflows & OpenAPI</h1>

<p align="center">
  <strong>Production B2B AI Search Intelligence (GEO / AEO) & Cross-Border Commerce Vision OCR</strong><br/>
  Listed on <a href="https://apify.com/strataparse">Apify Store</a> · <a href="https://registry.modelcontextprotocol.io/v0.1/servers?search=strataparse">Official MCP Registry</a> · RapidAPI
</p>

---

## 🚀 Live Production APIs & 128 MB Streamable-HTTP MCP Servers

| Product | Live Storefront | Streamable-HTTP MCP Endpoint | Primary B2B Use Case |
| :--- | :--- | :--- | :--- |
| **GEO & AEO Brand Visibility + 404 Broken Citation Finder** | [Apify Store](https://apify.com/strataparse/geo-citation-sov-mcp) | `https://strataparse--geo-citation-sov-mcp.apify.actor/mcp` | Track brand rank, competitor Share-of-Voice % & hijack 404 dead citations across ChatGPT, Perplexity & AI Overviews (`$0.35–$0.48 / 100 prompts`) |
| **1688 / Taobao / Alibaba Spec-Image Vision OCR to Shopify** | [Apify Store](https://apify.com/strataparse/cn-spec-ocr-shopify-mcp) | `https://strataparse--cn-spec-ocr-shopify-mcp.apify.actor/mcp` | Slice Chinese detail JPEG strips -> `cm`/`inch` size charts, volumetric weights, US/EU IP compliance & Shopify English JSON (`$1.00–$1.50 / 100 SKUs`) |

---

## ⚡ 1-Click n8n Workflow Templates ("Import from URL")

In **n8n**, open **Workflows → Add Workflow → `...` → Import from URL** and paste:

1. **Weekly GEO AI Brand Visibility & 404 Broken Citation Hijacker**
   ```text
   https://raw.githubusercontent.com/yaka612-jpg/strataparse-ai-integrations/main/n8n-workflows/1-geo-ai-visibility-broken-citation-hijacker.json
   ```
2. **1688 & Taobao to Shopify: Size-Chart Vision OCR & US/EU IP Compliance Pipeline**
   ```text
   https://raw.githubusercontent.com/yaka612-jpg/strataparse-ai-integrations/main/n8n-workflows/2-1688-to-shopify-spec-ocr-compliance-pipeline.json
   ```

---

## 🤖 Connect to Cursor, Windsurf, Claude Desktop & VS Code Copilot (MCP)

Both servers are registered in the **Official Model Context Protocol Registry**:
- `io.github.yaka612-jpg/strataparse-geo-visibility`
- `io.github.yaka612-jpg/strataparse-1688-shopify-ocr`

Add to `.cursor/mcp.json` or Windsurf (get a free Apify token at [console.apify.com/settings/integrations](https://console.apify.com/settings/integrations)):

```json
{
  "mcpServers": {
    "strataparse-geo-visibility": {
      "url": "https://strataparse--geo-citation-sov-mcp.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_API_TOKEN"
      }
    },
    "strataparse-1688-shopify-ocr": {
      "url": "https://strataparse--cn-spec-ocr-shopify-mcp.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_API_TOKEN"
      }
    }
  }
}
```

For **Claude Desktop**, copy [`mcp-configs/claude_desktop_config.json`](./mcp-configs/claude_desktop_config.json).

---

## 📜 OpenAPI 3.0.3 Specification
- [`openapi/openapi-3.0.3-rapidapi.json`](./openapi/openapi-3.0.3-rapidapi.json)

## License
MIT © [StrataParse Labs](https://apify.com/strataparse)
