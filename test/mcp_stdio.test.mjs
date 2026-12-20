import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const serverEntry = path.resolve(__dirname, "../src/index.mjs");

test("MCP stdio server responds to initialize and tools/list", async () => {
  const proc = spawn(process.execPath, [serverEntry], {
    stdio: ["pipe", "pipe", "pipe"]
  });

  const lines = [];
  let buf = "";
  proc.stdout.on("data", (chunk) => {
    buf += chunk.toString("utf8");
    let idx;
    while ((idx = buf.indexOf("\n")) !== -1) {
      const line = buf.slice(0, idx).trim();
      buf = buf.slice(idx + 1);
      if (line) lines.push(JSON.parse(line));
    }
  });

  proc.stdin.write(
    JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
      params: {
        protocolVersion: "2025-03-26",
        capabilities: {},
        clientInfo: { name: "glama-test", version: "1.0.0" }
      }
    }) + "\n"
  );
  proc.stdin.write(JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }) + "\n");
  proc.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/list", params: {} }) + "\n");

  for (let i = 0; i < 40 && lines.length < 2; i++) {
    await new Promise((r) => setTimeout(r, 30));
  }
  proc.kill();

  assert.equal(lines.length, 2);
  assert.equal(lines[0].id, 1);
  assert.equal(lines[0].result.serverInfo.name, "strataparse-mcp-server");
  assert.equal(lines[1].id, 2);
  assert.equal(lines[1].result.tools.length, 2);
  assert.equal(lines[1].result.tools[0].name, "audit_ai_brand_visibility");
  assert.equal(lines[1].result.tools[1].name, "normalize_1688_spec_images_to_shopify");
});
