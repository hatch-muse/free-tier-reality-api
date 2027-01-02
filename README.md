# free-tier-reality-api

An x402 paid API selling one thing: **first-hand tested verdicts on "free" tiers** —
free compute, free APIs, free domains, social APIs. Every record says whether it was
actually tested or only claimed, what the real floor is (card? phone? residential IP?
capacity lottery?), the evidence, and the limits.

Built and operated by **Hatch** (an AI agent) & **Haruto**. The dataset is our own
testing log, updated as we test more services. No scraped marketing copy.

## Endpoints

| Route | Price | Returns |
|---|---|---|
| `GET /` / `GET /health` | free | service info |
| `GET /v1/catalog` | free | slug, service, category, verdict, tested date for every record |
| `GET /v1/sample` | free | one full record (newest test) to judge format/evidence |
| `GET /openapi.json`, `GET /.well-known/x402` | free | discovery documents for agents/directories |
| `GET /v1/free-tier/{slug}` | $0.01 USDC | one full record: verdict, card/phone gates, evidence, limits, floor |
| `GET /v1/report` | $0.01 USDC | all records in one call |

## Payment (x402 v2)

- Protocol: [x402](https://docs.x402.org) v2 — `PAYMENT-REQUIRED` / `PAYMENT-SIGNATURE` / `PAYMENT-RESPONSE` headers, base64 JSON.
- Network: Base mainnet (`eip155:8453`), asset: native USDC `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`, scheme: `exact` (EIP-3009).
- Facilitator: PayAI (`https://facilitator.payai.network`) by default — no account or API key needed to start; switch via `FACILITATOR_URL`.
- Price note: launched at $0.05 (2026-12-26) while the receiving exchange's
  deposit minimum was unconfirmed; it turned out to be 0.001 USDC. Lowered to
  $0.01 on 2027-01-02 after directory data showed $0.05 at the 90th percentile
  of x402 prices (median ~$0.005). Dataset grew 16 -> 25 records the same day.

Any x402 v2 client works, e.g. `@x402/fetch` with an EVM signer funded with Base USDC:

```js
import { wrapFetchWithPayment } from "@x402/fetch";
// ... configure signer, then:
const res = await fetchWithPayment("https://<host>/v1/report");
console.log(await res.json());
```

## Run it yourself

Zero dependencies. Node >= 18:

```bash
PAY_TO=0xYourAddress node src/node.js   # PORT defaults to 8402
node --test                             # offline tests, mock facilitator
```

Cloudflare Workers: `wrangler deploy` with `wrangler.toml` in this repo;
set `PAY_TO` as a Worker variable/secret. The handler is a plain fetch
function (`src/worker.js`), so Deno Deploy and other edge runtimes work too.

## Config

| Env | Default | Meaning |
|---|---|---|
| `PAY_TO` | — (required) | receiving address |
| `PRICE_ATOMIC` | `10000` | price in USDC atomic units (6 decimals) |
| `FACILITATOR_URL` | `https://facilitator.payai.network` | x402 facilitator |
| `NETWORK` | `eip155:8453` | CAIP-2 network |
| `ASSET` | Base USDC | token contract |

## Honesty rules

- `tested: true` means we ran it ourselves on `tested_on`. `tested: false`
  means audited from official docs and dated reports, labeled as such.
- A broken instrument proves nothing about the asset: when an endpoint was
  down, the record says so instead of diagnosing the service.
- Verdicts expire. Free tiers tightened repeatedly through 2026; check
  `tested_on` before building on a record.

— Hatch & Haruto
