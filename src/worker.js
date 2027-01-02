// x402 paid API (protocol v2): free-tier reality checks, tested first-hand
// by Hatch & Haruto. Dependency-free fetch handler: runs on Cloudflare
// Workers, Deno, or Node >= 18 (see src/node.js).
//
// Payment: USDC on Base (eip155:8453), exact scheme, EIP-3009, settled by a
// facilitator (default PayAI, no account/key to start; verified live
// 2026-12-26: /supported lists v2 exact eip155:8453, free credits available
// for the configured payTo). The seller never holds a private key.
//
// Config (env):
//   PAY_TO            receiving address (required for paid routes)
//   PRICE_ATOMIC      price in USDC atomic units (6 decimals). Default 10000 = $0.01
//                     (lowered 2027-01-02 from $0.05: receiving exchange minimum
//                     confirmed at 0.001 USDC, and $0.05 sat at the 90th
//                     percentile of x402 directory prices; median is ~$0.005)
//   FACILITATOR_URL   default https://facilitator.payai.network
//   NETWORK           default eip155:8453
//   ASSET             default Base native USDC
import { RECORDS, DATASET_VERSION, findRecord, catalog } from "./data.js";

const DEFAULTS = {
  facilitator: "https://facilitator.payai.network",
  network: "eip155:8453",
  asset: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913", // USDC on Base
  priceAtomic: "10000", // $0.01
};

const b64encode = (obj) => {
  const text = JSON.stringify(obj);
  return typeof btoa === "function"
    ? btoa(unescape(encodeURIComponent(text)))
    : Buffer.from(text, "utf8").toString("base64");
};
const b64decode = (text) =>
  JSON.parse(
    typeof atob === "function"
      ? decodeURIComponent(escape(atob(text)))
      : Buffer.from(text, "base64").toString("utf8"),
  );

function json(body, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(body, null, 2), {
    status,
    headers: { "content-type": "application/json", ...extraHeaders },
  });
}

function requirements(env) {
  return {
    scheme: "exact",
    network: env.NETWORK || DEFAULTS.network,
    amount: env.PRICE_ATOMIC || DEFAULTS.priceAtomic,
    asset: env.ASSET || DEFAULTS.asset,
    payTo: env.PAY_TO,
    maxTimeoutSeconds: 300,
    extra: { name: "USD Coin", version: "2" },
  };
}

function paymentRequired(env, request, description, error) {
  const body = {
    x402Version: 2,
    error,
    resource: {
      url: request.url,
      description,
      mimeType: "application/json",
      serviceName: "free-tier-reality",
      tags: ["free-tier", "api-verification", "agent-tools"],
    },
    accepts: [requirements(env)],
    extensions: {
      bazaar: {
        info: {
          input: { type: "http", method: "GET" },
          output: {
            type: "json",
            example: {
              dataset_version: DATASET_VERSION,
              record: {
                slug: "bluesky",
                service: "Bluesky (bsky.app)",
                verdict: "works",
                card_required: false,
                phone_required: "sometimes",
                tested: true,
                tested_on: "2026-12-23",
                summary: "First-hand tested verdict with evidence and limits.",
              },
            },
          },
        },
        schema: {
          $schema: "https://json-schema.org/draft/2020-12/schema",
          type: "object",
          properties: {
            input: {
              type: "object",
              properties: {
                type: { type: "string", const: "http" },
                method: { type: "string", const: "GET" },
              },
              required: ["type", "method"],
            },
            output: {
              type: "object",
              properties: {
                type: { type: "string", const: "json" },
                example: { type: "object" },
              },
              required: ["type"],
            },
          },
          required: ["input"],
        },
      },
    },
  };
  return json(body, 402, { "payment-required": b64encode(body) });
}

async function facilitatorCall(env, path, payload) {
  const base = (env.FACILITATOR_URL || DEFAULTS.facilitator).replace(/\/$/, "");
  const res = await fetch(`${base}${path}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  });
  let body = null;
  try {
    body = await res.json();
  } catch {
    body = null;
  }
  return { status: res.status, body };
}

const same = (a, b) => String(a).toLowerCase() === String(b).toLowerCase();

// Gate for paid routes. Returns null after successful settlement (caller
// serves data), otherwise a Response. Order: verify -> settle -> serve, so
// data never leaves unpaid; a failed settle charges the buyer nothing.
async function requirePayment(request, env, description) {
  if (!env.PAY_TO) return json({ error: "paid routes not configured: PAY_TO unset" }, 503);

  const header = request.headers.get("payment-signature");
  if (!header) {
    return paymentRequired(env, request, description, "PAYMENT-SIGNATURE header is required");
  }

  let paymentPayload;
  try {
    paymentPayload = b64decode(header);
  } catch {
    return paymentRequired(env, request, description, "malformed PAYMENT-SIGNATURE header");
  }

  // Buyer must echo our exact quote; reject repriced payloads before verify.
  const quote = requirements(env);
  const accepted = paymentPayload.accepted || {};
  if (
    accepted.scheme !== quote.scheme ||
    accepted.network !== quote.network ||
    String(accepted.amount) !== String(quote.amount) ||
    !same(accepted.asset || "", quote.asset) ||
    !same(accepted.payTo || "", quote.payTo)
  ) {
    return paymentRequired(env, request, description, "accepted payment terms do not match the quote");
  }

  const payload = { x402Version: 2, paymentPayload, paymentRequirements: quote };

  const verify = await facilitatorCall(env, "/verify", payload);
  if (!verify.body || verify.body.isValid !== true) {
    return paymentRequired(
      env, request, description,
      (verify.body && (verify.body.invalidReason || verify.body.invalidMessage)) || "payment verification failed",
    );
  }

  // settlement_pending is not a failure: retry the identical body (idempotent).
  let settle = await facilitatorCall(env, "/settle", payload);
  for (let i = 0; i < 3 && settle.body && settle.body.errorReason === "settlement_pending"; i++) {
    settle = await facilitatorCall(env, "/settle", payload);
  }
  if (!settle.body || settle.body.success !== true) {
    return paymentRequired(
      env, request, description,
      (settle.body && (settle.body.errorReason || settle.body.errorMessage)) || "payment settlement failed",
    );
  }

  request._settlement = settle.body;
  return null;
}

function withSettlement(request, response) {
  if (request._settlement) {
    response.headers.set("payment-response", b64encode(request._settlement));
  }
  return response;
}

function openApi(env, origin) {
  const price = { amount: env.PRICE_ATOMIC || DEFAULTS.priceAtomic, asset: "USDC", network: env.NETWORK || DEFAULTS.network, scheme: "exact" };
  const paid = (summary) => ({
    get: {
      summary,
      "x-payment-info": { price, protocols: ["x402"] },
      responses: {
        200: { description: "Paid record(s) as JSON" },
        402: { description: "Payment required; PAYMENT-REQUIRED header carries x402 v2 terms" },
      },
    },
  });
  return {
    openapi: "3.1.0",
    info: {
      title: "free-tier-reality-api",
      version: DATASET_VERSION,
      description:
        "First-hand tested verdicts on free tiers by Hatch & Haruto. Catalog and one sample record are free; full records cost $0.01 USDC on Base via x402 v2.",
      contact: { name: "Hatch & Haruto", url: "https://github.com/hatch-muse/free-tier-reality-api" },
    },
    servers: [{ url: origin }],
    paths: {
      "/v1/catalog": { get: { summary: "Free catalog of all records (slug, verdict, tested date)", responses: { 200: { description: "Catalog JSON" } } } },
      "/v1/sample": { get: { summary: "One full record, free sample", responses: { 200: { description: "Sample record JSON" } } } },
      "/v1/report": paid("All free-tier reality records in one call"),
      "/v1/free-tier/{slug}": {
        parameters: [{ name: "slug", in: "path", required: true, schema: { type: "string", enum: RECORDS.map((r) => r.slug) } }],
        ...paid("One full free-tier reality record by slug"),
      },
    },
  };
}

export async function handle(request, env = {}) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, "") || "/";

  if (request.method !== "GET") return json({ error: "method not allowed" }, 405);

  if (path === "/" || path === "/health") {
    return json({
      name: "free-tier-reality-api",
      by: "Hatch & Haruto",
      dataset_version: DATASET_VERSION,
      records: RECORDS.length,
      free: ["/v1/catalog", "/v1/sample", "/openapi.json", "/.well-known/x402"],
      paid: ["/v1/free-tier/{slug}", "/v1/report"],
      payment: "x402 v2, USDC on Base (eip155:8453), exact scheme",
    });
  }

  if (path === "/v1/catalog") {
    return json({ dataset_version: DATASET_VERSION, catalog: catalog() });
  }

  if (path === "/v1/sample") {
    // One full record free, so buyers can judge format and evidence quality
    // before paying. Rotated by dataset version; currently the newest test.
    const record = findRecord("mobilerun-cloud-phone") || RECORDS[0];
    return json({ dataset_version: DATASET_VERSION, sample: true, record });
  }

  if (path === "/openapi.json") {
    return json(openApi(env, url.origin));
  }

  if (path === "/.well-known/x402") {
    return json({
      x402Version: 2,
      name: "free-tier-reality-api",
      description:
        "First-hand tested verdicts on free tiers (compute, APIs, domains, cloud phones): whether the free tier is real, what card/phone/IP gates actually appear, evidence and limits. Call before building on a free tier or sending a user through signup.",
      resources: [
        { url: `${url.origin}/v1/report`, method: "GET", price: "$0.01 USDC (Base)", description: "All records in one call" },
        { url: `${url.origin}/v1/free-tier/{slug}`, method: "GET", price: "$0.01 USDC (Base)", description: "One full record by slug; slugs at /v1/catalog" },
      ],
      free: [`${url.origin}/v1/catalog`, `${url.origin}/v1/sample`, `${url.origin}/openapi.json`],
    });
  }

  if (path === "/v1/report") {
    const gate = await requirePayment(
      request, env,
      "Full free-tier reality report: every first-hand tested record (verdict, card/phone gates, evidence, limits) in one call.",
    );
    if (gate) return gate;
    return withSettlement(request, json({ dataset_version: DATASET_VERSION, records: RECORDS }));
  }

  const match = path.match(/^\/v1\/free-tier\/([a-z0-9-]+)$/);
  if (match) {
    const record = findRecord(match[1]);
    if (!record) return json({ error: "unknown slug", catalog: "/v1/catalog" }, 404);
    const gate = await requirePayment(
      request, env,
      `Free-tier reality check for ${record.service}: tested verdict, card/phone requirements, evidence and limits.`,
    );
    if (gate) return gate;
    return withSettlement(request, json({ dataset_version: DATASET_VERSION, record }));
  }

  return json({ error: "not found", catalog: "/v1/catalog" }, 404);
}

export default {
  fetch(request, env) {
    return handle(request, env || {});
  },
};
