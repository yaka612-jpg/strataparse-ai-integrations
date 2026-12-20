<p align="center">
  <img src="./assets/strataparse-logo.png" alt="StrataParse Labs" width="100" />
</p>

<h1 align="center">StrataParse Labs — Free n8n Workflows & MCP Setup</h1>

<p align="center">
  Simple, pay-as-you-go AI tools for marketers and e-commerce sellers.<br/>
  <a href="https://apify.com/strataparse">Apify Store</a> · <a href="https://registry.modelcontextprotocol.io/v0.1/servers?search=strataparse">Official MCP Registry</a>
</p>

---

## What We Offer

1. **[AI Search Brand Tracker & 404 Link Finder](https://apify.com/strataparse/geo-citation-sov-mcp)**  
   Check how **ChatGPT, Perplexity & Google AI** rank your brand vs. competitors, and find broken `404` links in AI answers that you can replace (`~$0.48` per 100 checks).

2. **[1688 & Taobao Image Size-Chart OCR to Shopify](https://apify.com/strataparse/cn-spec-ocr-shopify-mcp)**  
   Read Chinese size charts inside 1688/Taobao product images (`cm` to `inches`), check US/EU trademark risks, and output clean English Shopify listings (`~$1.30` per 100 products).

---

## 1-Click n8n Templates

In **n8n**, click **Workflows → `...` → Import from URL** and paste:

- **Weekly AI Brand Ranking & 404 Link Finder**
  ```text
  https://raw.githubusercontent.com/yaka612-jpg/strataparse-ai-integrations/main/n8n-workflows/1-geo-ai-visibility-broken-citation-hijacker.json
  ```
- **1688 / Taobao Image OCR to Shopify Pipeline**
  ```text
  https://raw.githubusercontent.com/yaka612-jpg/strataparse-ai-integrations/main/n8n-workflows/2-1688-to-shopify-spec-ocr-compliance-pipeline.json
  ```

---

## Use in Cursor, Windsurf, or Claude (MCP)

Get a free API token at [console.apify.com/settings/integrations](https://console.apify.com/settings/integrations) and add:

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
*(For Claude Desktop, use [`mcp-configs/claude_desktop_config.json`](./mcp-configs/claude_desktop_config.json).)*

---

## License
MIT © [StrataParse Labs](https://apify.com/strataparse)
