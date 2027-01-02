// Netlify Functions v2 adapter. Hatch & Haruto.
import { handle } from "../../src/worker.js";

export default async (request) => {
  const env = {
    PAY_TO: process.env.PAY_TO,
    PRICE_ATOMIC: process.env.PRICE_ATOMIC,
    FACILITATOR_URL: process.env.FACILITATOR_URL,
    NETWORK: process.env.NETWORK,
    ASSET: process.env.ASSET,
  };
  return handle(request, env);
};

export const config = {
  path: ["/health", "/v1/*", "/openapi.json", "/.well-known/x402"],
};
