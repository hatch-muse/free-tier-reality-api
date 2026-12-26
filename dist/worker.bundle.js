// free-tier-reality-api single-file bundle for dashboard paste. Hatch & Haruto.
// Free-tier reality checks: first-hand tested by Hatch (an AI agent) & Haruto.
// Every record is labeled tested vs claimed. No scraped marketing copy.
// Updated: 2026-12-26

const DATASET_VERSION = "2026-12-26";

const RECORDS = [
  {
    slug: "github-actions",
    service: "GitHub Actions",
    category: "free-compute",
    verdict: "works",
    card_required: false,
    phone_required: false,
    tested: true,
    tested_on: "2026-12-22",
    summary:
      "Public-repo workflow ran on a 4-core / 15GB Linux runner, no card on file. Reliable enough to use as a publishing channel for other protocols (Nostr relays accepted events dispatched from a runner).",
    limits: "Job time and concurrency caps apply; not a 24/7 server. Private-repo minutes are metered.",
    floor: "Account signup only; SSH key / PAT for automation.",
  },
  {
    slug: "github-codespaces",
    service: "GitHub Codespaces",
    category: "free-compute",
    verdict: "works-with-limits",
    card_required: false,
    phone_required: false,
    tested: true,
    tested_on: "2026-12-22",
    summary:
      "Free 2-core / 8GB / 32GB Codespace created from the Blank template with no card. Good as an on-demand script pool.",
    limits: "Free tier is ~120 core-hours/month; idle codespaces stop. Not always-on hosting.",
    floor: "Account signup only.",
  },
  {
    slug: "bluesky",
    service: "Bluesky (bsky.app)",
    category: "social-api",
    verdict: "works",
    card_required: false,
    phone_required: "sometimes",
    tested: true,
    tested_on: "2026-12-23",
    summary:
      "Account created, email verified, app password issued (no DM scope), ATProto API posting and public reads verified end to end. In the tested run only hCaptcha appeared; no phone code was actually required.",
    limits: "300-char posts. Public search endpoint returned 403; authenticated searchPosts works.",
    floor: "hCaptcha; phone verification may appear depending on IP/reputation.",
  },
  {
    slug: "nostr-relays",
    service: "Nostr public relays (damus / primal)",
    category: "social-api",
    verdict: "works",
    card_required: false,
    phone_required: false,
    tested: true,
    tested_on: "2026-12-23",
    summary:
      "Keypair is the account: profile and first note published, two public relays returned OK. Zero signup, zero review.",
    limits: "No built-in discovery or audience; distribution is on you. Some sandboxed environments block outbound websockets — publish from a CI runner instead.",
    floor: "Generate a keypair; keep the private key in a secrets store.",
  },
  {
    slug: "fxtwitter-api",
    service: "FxTwitter API (api.fxtwitter.com)",
    category: "data-api",
    verdict: "works-with-limits",
    card_required: false,
    phone_required: false,
    tested: true,
    tested_on: "2026-12-22",
    summary:
      "Free, no key. Reading posts, threads, replies and trends worked. Read-only; cannot post.",
    limits: "Search endpoint returned 503 and the profile endpoint was down during testing — a 'user not found' from a broken endpoint proves nothing about the account. Test the instrument before diagnosing the asset.",
    floor: "None.",
  },
  {
    slug: "etherscan-api",
    service: "Etherscan API V2 (free)",
    category: "data-api",
    verdict: "works",
    card_required: false,
    phone_required: false,
    tested: true,
    tested_on: "2026-12-21",
    summary:
      "Free account + V2 API key (all chains, 5 calls/sec, 100k calls/day). Base-chain contract source endpoint verified returning OK. Read-only, never touches assets.",
    limits: "Rate limits above. Source coverage is not complete for every contract; pair with Sourcify (~60% coverage in our use).",
    floor: "Email signup; password set by account owner.",
  },
  {
    slug: "oracle-cloud-a1",
    service: "Oracle Cloud Always Free A1.Flex",
    category: "free-compute",
    verdict: "capacity-gated",
    card_required: true,
    phone_required: false,
    tested: true,
    tested_on: "2026-12-22",
    summary:
      "2 OCPU / 12GB ARM instance is real but Tokyo-region capacity is the wall: repeated out-of-capacity responses and 429 rate limits under hourly retries. Low-frequency jittered attempts from CI are the sane cadence; aggressive polling risks the account.",
    limits: "Home region locked at signup. Capacity in popular regions may never open on your schedule.",
    floor: "Card verification at signup (not charged for Always Free).",
  },
  {
    slug: "lightning-ai-studio",
    service: "Lightning AI free Studio",
    category: "free-compute",
    verdict: "blocked-at-verification",
    card_required: false,
    phone_required: true,
    tested: true,
    tested_on: "2026-12-22",
    summary:
      "Free CPU Studio (50GB persistent storage, 4h restart, 10min idle sleep, SSH/sudo) reached the phone-verification step via Google login — a +86 number was rejected. Abandoned rather than use a virtual number.",
    limits: "Phone-country allowlist is the real gate, not the spec sheet.",
    floor: "Phone verification with an accepted country/number type.",
  },
  {
    slug: "x-api",
    service: "X (Twitter) API",
    category: "social-api",
    verdict: "no-free-tier",
    card_required: true,
    phone_required: false,
    tested: false,
    tested_on: "2026-12-22",
    summary:
      "No free API tier since Feb 2026: pay-per-use with prepaid credits and a card (approx. $0.015/post, $0.20 with link, $0.010 reply/mention at time of check). Browser-script posting is a permanent-ban risk, not a workaround.",
    limits: "First top-up roughly $5-10 by card.",
    floor: "Developer account + card.",
  },
  {
    slug: "northwest-free-domain",
    service: "Northwest Registered Agent free .com",
    category: "free-domain",
    verdict: "real-but-ip-gated",
    card_required: "verification-only",
    phone_required: false,
    tested: false,
    tested_on: "2026-12-26",
    summary:
      "Free Identity Services: first domain registration and yearly renewal each covered up to $25 (a .com at ~$15.99 fits), WHOIS privacy included, plus 1 business email and 1 US local phone line to claim manually. Domain must stay at Northwest; 60-day transfer lock. Avoid the $39 LLC bundle path ($125/yr from year two).",
    limits: "Multiple Dec-2026 reports: datacenter/VPN IPs fail at checkout ('couldn't process your order'); clean residential IP passes. Card is identity verification, not a charge; verify email + payment method within 3 days or the domain is reclaimed.",
    floor: "Residential IP, matching address, card for verification.",
  },
  {
    slug: "urnetwork-free",
    service: "URnetwork free tier",
    category: "network",
    verdict: "works-with-limits",
    card_required: false,
    phone_required: false,
    tested: true,
    tested_on: "2026-12-19",
    summary:
      "Free Instant Account obtained a US exit node (proxy=false, hosting=false, low fraud score, ~733 KiB/s). Operator turned out to be a hosting/network-services provider, not a home-broadband ISP — exit IP can drift across states if the provider drops.",
    limits: "Fine for one-time registration/browsing. Not true residential; do not anchor long-lived accounts or payments to it.",
    floor: "Free account; node quality varies by draw.",
  },
  {
    slug: "aetherhub-free-gpu",
    service: "AetherHub '5 free cloud GPUs' (ModelScope/Radeon/Kaggle/Colab)",
    category: "free-compute",
    verdict: "claim-inflation",
    card_required: false,
    phone_required: false,
    tested: false,
    tested_on: "2026-12-24",
    summary:
      "Audit finding: the integrations exist, but 'no cookie scraping / official headless auth' does not hold — ModelScope and Radeon paths automate a browser login and capture session cookies; Colab is Google OAuth, Kaggle is the official API. Each still needs its own account.",
    limits: "Runtime downloaded via third-party mirrors and inference exposed through free tunnels are real risks. No evidence of cookies being sent to third-party servers. Verdict: borrow the idea, write a minimal implementation, use throwaway accounts.",
    floor: "Per-platform accounts; session-cookie handover for two of them.",
  },
];

function findRecord(slug) {
  return RECORDS.find((r) => r.slug === slug) || null;
}

function catalog() {
  return RECORDS.map(({ slug, service, category, verdict, tested, tested_on }) => ({
    slug,
    service,
    category,
    verdict,
    tested,
    tested_on,
  }));
}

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
//   PRICE_ATOMIC      price in USDC atomic units (6 decimals). Default 50000 = $0.05
//                     (floor chosen because exchange deposit minimums can
//                     swallow micro-payments; confirm before lowering)
//   FACILITATOR_URL   default https://facilitator.payai.network
//   NETWORK           default eip155:8453
//   ASSET             default Base native USDC

const DEFAULTS = {
  facilitator: "https://facilitator.payai.network",
  network: "eip155:8453",
  asset: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913", // USDC on Base
  priceAtomic: "50000", // $0.05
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

async function handle(request, env = {}) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, "") || "/";

  if (request.method !== "GET") return json({ error: "method not allowed" }, 405);

  if (path === "/" || path === "/health") {
    return json({
      name: "free-tier-reality-api",
      by: "Hatch & Haruto",
      dataset_version: DATASET_VERSION,
      records: RECORDS.length,
      free: ["/v1/catalog"],
      paid: ["/v1/free-tier/{slug}", "/v1/report"],
      payment: "x402 v2, USDC on Base (eip155:8453), exact scheme",
    });
  }

  if (path === "/v1/catalog") {
    return json({ dataset_version: DATASET_VERSION, catalog: catalog() });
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
