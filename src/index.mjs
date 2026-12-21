#!/usr/bin/env node
/**
 * StrataParse Labs — Open-Source MCP Server (stdio)
 *
 * Exposes two production AI tools over the Model Context Protocol (MCP):
 * 1. audit_ai_brand_visibility — Check how ChatGPT, Perplexity & Google AI rank a brand vs. competitors, plus find broken 404 links cited in AI answers.
 * 2. normalize_1688_spec_images_to_shopify — Read Chinese size charts inside 1688 & Taobao product images (cm to inches), check US/EU trademark risks, and export English Shopify JSON.
 *
 * Authentication:
 * Set `APIFY_API_TOKEN` (free trial token at https://console.apify.com/settings/integrations)
 * or `STRATAPARSE_LICENSE_KEY`. Tool discovery (`initialize`, `tools/list`) works without a token.
 */

const SERVER_INFO = {
  name: "strataparse-mcp-server",
  version: "1.0.1"
};

const TOOLS = [
  {
    name: "audit_ai_brand_visibility",
    title: "AI Search Brand Rank & 404 Broken Link Finder",
    description:
      "Analyzes AI search answers (ChatGPT, Perplexity, Gemini, Google AI Overviews) to measure target brand ranking position, competitor Share of Voice %, sentiment, and checks cited URLs for broken HTTP 404 dead links you can replace.",
    annotations: {
      title: "AI Search Brand Rank & 404 Link Finder",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true
    },
    inputSchema: {
      type: "object",
      additionalProperties: false,
      required: ["query", "targetBrand"],
      properties: {
        query: {
          type: "string",
          description: "Buyer search query or AI prompt (e.g. 'Best wiki software for remote teams')."
        },
        targetBrand: {
          type: "string",
          description: "Your brand or domain name to track (e.g. 'Notion')."
        },
        competitors: {
          type: "array",
          items: { type: "string" },
          description: "Optional list of competitor brand names (e.g. ['Coda', 'Obsidian'])."
        },
        aiAnswerText: {
          type: "string",
          description: "Captured AI answer text to analyze. Omit only when liveGroundedQuery is true on a paid plan."
        },
        citedUrls: {
          type: "array",
          items: { type: "string" },
          description: "Optional list of URLs cited in the AI answer to check for HTTP 404 dead links."
        },
        checkCitationHealth: {
          type: "boolean",
          default: true,
          description: "When true, checks every cited URL for HTTP 404/410 dead links and missing FAQ/Article schema."
        },
        liveGroundedQuery: {
          type: "boolean",
          default: false,
          description: "Paid Apify plans only: run a live Google Search grounded query when aiAnswerText is omitted."
        }
      }
    }
  },
  {
    name: "normalize_1688_spec_images_to_shopify",
    title: "1688 & Taobao Chinese Size-Chart Image OCR to Shopify",
    description:
      "Reads Chinese size charts, fabric percentages, and weights hidden inside 1688 & Taobao product images. Converts cm to inches and jin to kg/lbs, screens for US/EU trademark or FDA/FCC compliance risks, and outputs clean English Shopify product JSON.",
    annotations: {
      title: "1688 & Taobao Image Size-Chart OCR to Shopify",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true
    },
    inputSchema: {
      type: "object",
      additionalProperties: false,
      required: ["rawTitleZh"],
      properties: {
        rawTitleZh: {
          type: "string",
          description: "Chinese product title from 1688, Taobao, Tmall, or Xiaohongshu."
        },
        detailImageUrls: {
          type: "array",
          items: { type: "string" },
          description: "Public URLs of Chinese product detail strip or size-chart images (JPEG/PNG/WebP)."
        },
        priceCny: {
          type: "number",
          description: "Optional supplier wholesale price in Chinese Yuan (CNY)."
        },
        moq: {
          type: "integer",
          description: "Optional minimum order quantity (MOQ)."
        },
        rawAttributes: {
          type: "object",
          additionalProperties: { type: "string" },
          description: "Optional key-value Chinese specification attributes from the supplier page."
        },
        targetMarketplace: {
          type: "string",
          enum: ["shopify", "amazon", "both"],
          default: "shopify",
          description: "Target English e-commerce listing format."
        },
        checkIpCompliance: {
          type: "boolean",
          default: true,
          description: "When true, checks for protected US/EU brand names and FDA/FCC/CE restricted claims."
        }
      }
    }
  }
];

async function callApifyActor(actorSlug, inputPayload, apifyToken) {
  const url = `https://api.apify.com/v2/acts/${encodeURIComponent(actorSlug)}/run-sync-get-dataset-items?timeout=90`;
  const resp = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${apifyToken}`
    },
    body: JSON.stringify(inputPayload)
  });

  const text = await resp.text();
  if (!resp.ok) {
    throw new Error(`Apify Actor ${actorSlug} returned HTTP ${resp.status}: ${text.slice(0, 300)}`);
  }
  return JSON.parse(text);
}

async function handleToolCall(name, args = {}) {
  const apifyToken = (process.env.APIFY_API_TOKEN || process.env.APIFY_TOKEN || "").trim();
  const licenseKey = (process.env.STRATAPARSE_LICENSE_KEY || "").trim();

  if (name === "audit_ai_brand_visibility") {
    if (!apifyToken && licenseKey) {
      const resp = await fetch("https://geo-ocr-mcp-hub.cloud.run/v1/extension/geo-scan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Extension-Client-Id": "mcp00000-0000-4000-8000-000000000001",
          "X-Extension-License-Key": licenseKey
        },
        body: JSON.stringify({
          item: {
            query: args.query,
            target_brand: args.targetBrand,
            competitors: Array.isArray(args.competitors) ? args.competitors : [],
            ai_answer_text: args.aiAnswerText || null,
            cited_urls: Array.isArray(args.citedUrls) ? args.citedUrls : []
          },
          check_citation_health: args.checkCitationHealth !== false,
          live_grounded_query: Boolean(args.liveGroundedQuery)
        })
      });
      const body = await resp.json();
      if (!resp.ok) {
        return {
          isError: true,
          content: [{ type: "text", text: JSON.stringify(body, null, 2) }]
        };
      }
      return {
        content: [{ type: "text", text: JSON.stringify(body.result, null, 2) }]
      };
    }

    if (!apifyToken) {
      return {
        isError: true,
        content: [
          {
            type: "text",
            text:
              "Missing APIFY_API_TOKEN (or STRATAPARSE_LICENSE_KEY). Get a free API token at https://console.apify.com/settings/integrations or a Pro key at https://yaka612-jpg.github.io/strataparse-ai-integrations/pricing.html."
          }
        ]
      };
    }

    const items = await callApifyActor(
      "strataparse~geo-citation-sov-mcp",
      {
        targetBrand: args.targetBrand,
        competitors: Array.isArray(args.competitors) ? args.competitors : [],
        checkCitationHealth: args.checkCitationHealth !== false,
        liveGroundedQuery: Boolean(args.liveGroundedQuery),
        items: [
          {
            query: args.query,
            target_brand: args.targetBrand,
            competitors: Array.isArray(args.competitors) ? args.competitors : [],
            ai_answer_text: args.aiAnswerText || null,
            cited_urls: Array.isArray(args.citedUrls) ? args.citedUrls : []
          }
        ]
      },
      apifyToken
    );

    return {
      content: [{ type: "text", text: JSON.stringify(items, null, 2) }]
    };
  }

  if (name === "normalize_1688_spec_images_to_shopify") {
    // Support either Apify Token OR StrataParse Pro License Key!
    if (!apifyToken && licenseKey) {
      const resp = await fetch("https://geo-ocr-mcp-hub.cloud.run/v1/extension/scan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Extension-Client-Id": "mcp00000-0000-4000-8000-000000000001",
          "X-Extension-License-Key": licenseKey
        },
        body: JSON.stringify({
          product: {
            source_platform: "1688",
            raw_title_zh: args.rawTitleZh,
            price_cny: typeof args.priceCny === "number" ? args.priceCny : null,
            moq: typeof args.moq === "number" ? args.moq : 1,
            raw_attributes: args.rawAttributes || {},
            detail_image_urls: Array.isArray(args.detailImageUrls) ? args.detailImageUrls : []
          },
          target_marketplace: args.targetMarketplace || "shopify",
          check_ip_compliance: args.checkIpCompliance !== false
        })
      });
      const body = await resp.json();
      if (!resp.ok) {
        return {
          isError: true,
          content: [{ type: "text", text: JSON.stringify(body, null, 2) }]
        };
      }
      return {
        content: [{ type: "text", text: JSON.stringify(body.result, null, 2) }]
      };
    }

    if (!apifyToken) {
      return {
        isError: true,
        content: [
          {
            type: "text",
            text:
              "Missing APIFY_API_TOKEN (or STRATAPARSE_LICENSE_KEY). Get a free token at https://console.apify.com/settings/integrations to run https://apify.com/strataparse/cn-spec-ocr-shopify-mcp."
          }
        ]
      };
    }

    const items = await callApifyActor(
      "strataparse~cn-spec-ocr-shopify-mcp",
      {
        targetMarketplace: args.targetMarketplace || "shopify",
        checkIpCompliance: args.checkIpCompliance !== false,
        cnyToUsdRate: "0.14",
        products: [
          {
            source_platform: "1688",
            raw_title_zh: args.rawTitleZh,
            price_cny: typeof args.priceCny === "number" ? args.priceCny : undefined,
            moq: typeof args.moq === "number" ? args.moq : undefined,
            raw_attributes: args.rawAttributes || {},
            detail_image_urls: Array.isArray(args.detailImageUrls) ? args.detailImageUrls : []
          }
        ]
      },
      apifyToken
    );

    return {
      content: [{ type: "text", text: JSON.stringify(items, null, 2) }]
    };
  }

  throw Object.assign(new Error(`Unknown tool: ${name}`), { code: -32601 });
}

async function dispatchRpcMessage(msg) {
  if (!msg || typeof msg !== "object") return null;

  // Notifications have no `id` and expect no response
  if (msg.id === undefined || msg.id === null) {
    return null;
  }

  const { id, method, params } = msg;
  try {
    if (method === "initialize") {
      const clientProto = (params && params.protocolVersion) || "2024-11-05";
      const supported = ["2025-06-18", "2025-03-26", "2024-11-05"];
      const negotiated = supported.includes(clientProto) ? clientProto : "2024-11-05";
      return {
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: negotiated,
          capabilities: {
            tools: { listChanged: false },
            resources: { listChanged: false },
            prompts: { listChanged: false }
          },
          serverInfo: SERVER_INFO
        }
      };
    }

    if (method === "ping") {
      return { jsonrpc: "2.0", id, result: {} };
    }

    if (method === "tools/list") {
      return { jsonrpc: "2.0", id, result: { tools: TOOLS } };
    }

    if (method === "resources/list") {
      return { jsonrpc: "2.0", id, result: { resources: [] } };
    }

    if (method === "resources/templates/list") {
      return { jsonrpc: "2.0", id, result: { resourceTemplates: [] } };
    }

    if (method === "prompts/list") {
      return { jsonrpc: "2.0", id, result: { prompts: [] } };
    }

    if (method === "tools/call") {
      const toolName = params && params.name;
      const toolArgs = (params && params.arguments) || {};
      const toolRes = await handleToolCall(toolName, toolArgs);
      return { jsonrpc: "2.0", id, result: toolRes };
    }

    return {
      jsonrpc: "2.0",
      id,
      error: { code: -32601, message: `Method not found: ${method}` }
    };
  } catch (err) {
    return {
      jsonrpc: "2.0",
      id,
      error: {
        code: typeof err.code === "number" ? err.code : -32603,
        message: err.message || "Internal MCP error"
      }
    };
  }
}

// Stdio transport supporting standard MCP newline-delimited JSON-RPC (and Content-Length framing fallback)
let useContentLengthFraming = false;
let rawBuffer = Buffer.alloc(0);

function writeResponse(respObj) {
  if (!respObj) return;
  const jsonStr = JSON.stringify(respObj);
  if (useContentLengthFraming) {
    const byteLen = Buffer.byteLength(jsonStr, "utf8");
    process.stdout.write(`Content-Length: ${byteLen}\r\n\r\n${jsonStr}`);
  } else {
    process.stdout.write(`${jsonStr}\n`);
  }
}

async function processBuffer() {
  while (rawBuffer.length > 0) {
    const preview = rawBuffer.slice(0, 32).toString("utf8");
    if (preview.toLowerCase().startsWith("content-length:")) {
      useContentLengthFraming = true;
      const sepIdx = rawBuffer.indexOf("\r\n\r\n");
      if (sepIdx === -1) return;
      const headerPart = rawBuffer.slice(0, sepIdx).toString("utf8");
      const m = headerPart.match(/content-length:\s*(\d+)/i);
      if (!m) {
        rawBuffer = rawBuffer.slice(sepIdx + 4);
        continue;
      }
      const len = parseInt(m[1], 10);
      const totalNeeded = sepIdx + 4 + len;
      if (rawBuffer.length < totalNeeded) return;
      const bodyStr = rawBuffer.slice(sepIdx + 4, totalNeeded).toString("utf8");
      rawBuffer = rawBuffer.slice(totalNeeded);
      try {
        const msg = JSON.parse(bodyStr);
        const resp = await dispatchRpcMessage(msg);
        writeResponse(resp);
      } catch (_) {}
    } else {
      const nlIdx = rawBuffer.indexOf(0x0a); // '\n'
      if (nlIdx === -1) return;
      const line = rawBuffer.slice(0, nlIdx).toString("utf8").trim();
      rawBuffer = rawBuffer.slice(nlIdx + 1);
      if (!line) continue;
      try {
        const msg = JSON.parse(line);
        const resp = await dispatchRpcMessage(msg);
        writeResponse(resp);
      } catch (_) {}
    }
  }
}

process.stdin.on("data", (chunk) => {
  rawBuffer = Buffer.concat([rawBuffer, chunk]);
  processBuffer().catch(() => {});
});
