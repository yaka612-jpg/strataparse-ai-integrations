# StrataParse Labs — MCP Servers, n8n Workflows & OpenAPI Integrations

Official integration templates, **Model Context Protocol (MCP)** client configurations, **n8n automation workflows**, and **OpenAPI 3.0.3** specifications for **[StrataParse Labs](https://apify.com/strataparse)** production B2B intelligence APIs.

---

## 🚀 Production APIs & Native MCP Standby Servers

### 1. [GEO Brand Visibility, Share-of-Voice & 404 Broken Citation Finder](https://apify.com/strataparse/geo-citation-sov-mcp)
Audit how **ChatGPT, Perplexity, Gemini, Claude, and Google AI Overviews** rank your brand against competitors:
- **Brand Mention & Rank Position (`#1`, `#2`, ...)** + **Competitor Share-of-Voice (`SOV%`)**
- **404 / 410 Broken AI Citation Hijack Finder**: Concurrently audits every external URL cited by AI engines to uncover dead links your SEO team can replace immediately
- **JSON-LD Schema.org Readiness Check** + actionable GEO content-gap recommendations
- **MCP Endpoint**: `https://strataparse--geo-citation-sov-mcp.apify.actor/mcp`

### 2. [1688 / Taobao / RedNote Chinese Spec-Image Vision OCR & Shopify Normalizer](https://apify.com/strataparse/cn-spec-ocr-shopify-mcp)
Turn Chinese factory wholesale listings (where 80%+ of garment & hardware measurements are locked inside tall vertical JPEG strip images) into Western-ready catalogs:
- **Smart Tall-Strip Image Slicer & Multimodal Vision OCR**: Converts Chinese measurement charts (`胸围/衣长/肩宽` in `cm`, weights in `斤`) into dual-unit **`cm` + `inch`** and **`kg` + `lb`** tables
- **Volumetric Freight Weight Estimator** + FOB USD conversion
- **US / EU Trademark & Regulatory Risk Scanner**: Flags protected Western brand names/logos and restricted **FDA / FCC / CE / CPSC** claims before you import
- **Drop-in Upstream Compatibility**: Auto-maps raw JSON rows from `scrapewise/alibaba-1688-scraper`, `zen-studio`, `crawleast`, or custom detail image lists into **Shopify / Amazon English JSON**
- **MCP Endpoint**: `https://strataparse--cn-spec-ocr-shopify-mcp.apify.actor/mcp`

---

## ⚡ 1-Click n8n Workflow Templates ("Import from URL")

In **n8n**, open **Workflows → Add Workflow → `...` (top-right menu) → Import from URL** and paste either raw URL below:

| Workflow Template | Direct n8n "Import from URL" Link |
| :--- | :--- |
| **1. Weekly GEO AI Brand Visibility & 404 Broken Citation Hijacker** | `https://raw.githubusercontent.com/yaka612-jpg/strataparse-ai-integrations/main/n8n-workflows/1-geo-ai-visibility-broken-citation-hijacker.json` |
| **2. 1688 & Taobao to Shopify: Size-Chart Vision OCR & US/EU IP Compliance Pipeline** | `https://raw.githubusercontent.com/yaka612-jpg/strataparse-ai-integrations/main/n8n-workflows/2-1688-to-shopify-spec-ocr-compliance-pipeline.json` |

---

## 🤖 Connect to Claude Desktop, Cursor, Windsurf & Cline (MCP)

1. Grab a free Apify API token at [console.apify.com/settings/integrations](https://console.apify.com/settings/integrations).
2. Add to **Cursor (`.cursor/mcp.json`)** or **Windsurf**:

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

*(For **Claude Desktop**, see [`mcp-configs/claude_desktop_config.json`](./mcp-configs/claude_desktop_config.json).)*

---

## 📜 OpenAPI 3.0.3 Specification (RapidAPI / Postman / Custom GPT Actions)

Import directly via Remote URL:
```text
https://raw.githubusercontent.com/yaka612-jpg/strataparse-ai-integrations/main/openapi/openapi-3.0.3-rapidapi.json
```

---

## License
MIT © [StrataParse Labs](https://apify.com/strataparse)
