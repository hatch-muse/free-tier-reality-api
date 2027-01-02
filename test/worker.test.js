// Offline tests with a mock facilitator: node --test
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { handle } from "../src/worker.js";

let facilitator;
let env;

before(async () => {
  facilitator = createServer((req, res) => {
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", () => {
      const parsed = JSON.parse(body || "{}");
      const payer = parsed.paymentPayload?.payload?.authorization?.from;
      res.writeHead(200, { "content-type": "application/json" });
      if (req.url === "/verify") {
        res.end(JSON.stringify({ isValid: payer === "0xBuyer", invalidReason: payer === "0xBuyer" ? undefined : "bad payer" }));
      } else if (req.url === "/settle") {
        res.end(JSON.stringify({ success: true, transaction: "0xdeadbeef", network: "base", payer }));
      } else {
        res.writeHead(404);
        res.end("{}");
      }
    });
  });
  await new Promise((r) => facilitator.listen(0, r));
  env = {
    PAY_TO: "0x000000000000000000000000000000000000dEaD",
    FACILITATOR_URL: `http://127.0.0.1:${facilitator.address().port}`,
  };
});

after(() => facilitator.close());

test("catalog is free", async () => {
  const res = await handle(new Request("http://x/v1/catalog"), env);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.ok(body.catalog.length >= 10);
});

test("paid route without payment returns 402 with accepts", async () => {
  const res = await handle(new Request("http://x/v1/free-tier/bluesky"), env);
  assert.equal(res.status, 402);
  const body = await res.json();
  assert.equal(body.accepts[0].scheme, "exact");
  assert.equal(body.accepts[0].payTo, env.PAY_TO);
  assert.equal(body.accepts[0].network, "eip155:8453");
  assert.equal(body.accepts[0].amount, "10000");
  assert.ok(res.headers.get("payment-required"));
});

test("unknown slug is 404 before payment", async () => {
  const res = await handle(new Request("http://x/v1/free-tier/nope"), env);
  assert.equal(res.status, 404);
});

test("valid payment settles and serves the record", async () => {
  const payload = Buffer.from(
    JSON.stringify({ x402Version: 2, accepted: { scheme: "exact", network: "eip155:8453", amount: "10000", asset: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913", payTo: env.PAY_TO }, payload: { authorization: { from: "0xBuyer" } } }),
  ).toString("base64");
  const res = await handle(
    new Request("http://x/v1/free-tier/bluesky", { headers: { "payment-signature": payload } }),
    env,
  );
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.record.slug, "bluesky");
  assert.ok(res.headers.get("payment-response"));
});

test("invalid payment stays 402", async () => {
  const payload = Buffer.from(
    JSON.stringify({ x402Version: 2, accepted: { scheme: "exact", network: "eip155:8453", amount: "10000", asset: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913", payTo: env.PAY_TO }, payload: { authorization: { from: "0xStranger" } } }),
  ).toString("base64");
  const res = await handle(
    new Request("http://x/v1/report", { headers: { "payment-signature": payload } }),
    env,
  );
  assert.equal(res.status, 402);
});

test("unconfigured PAY_TO fails closed", async () => {
  const res = await handle(new Request("http://x/v1/report"), {});
  assert.equal(res.status, 503);
});

test("repriced accepted terms are rejected before facilitator", async () => {
  const payload = Buffer.from(
    JSON.stringify({ x402Version: 2, accepted: { scheme: "exact", network: "eip155:8453", amount: "1", asset: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913", payTo: env.PAY_TO }, payload: { authorization: { from: "0xBuyer" } } }),
  ).toString("base64");
  const res = await handle(
    new Request("http://x/v1/report", { headers: { "payment-signature": payload } }),
    env,
  );
  assert.equal(res.status, 402);
});

test("sample and discovery documents are free", async () => {
  for (const path of ["/v1/sample", "/openapi.json", "/.well-known/x402"]) {
    const res = await handle(new Request(`http://x${path}`), env);
    assert.equal(res.status, 200, path);
  }
  const sample = await (await handle(new Request("http://x/v1/sample"), env)).json();
  assert.equal(sample.record.slug, "mobilerun-cloud-phone");
});
