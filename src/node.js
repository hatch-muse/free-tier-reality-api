// Node >= 18 adapter: node src/node.js  (PORT, PAY_TO, PRICE_ATOMIC, FACILITATOR_URL)
import { createServer } from "node:http";
import { handle } from "./worker.js";

const port = Number(process.env.PORT || 8402);

createServer(async (req, res) => {
  const url = `http://${req.headers.host || "localhost"}${req.url}`;
  const request = new Request(url, { method: req.method, headers: req.headers });
  const response = await handle(request, process.env);
  res.writeHead(response.status, Object.fromEntries(response.headers));
  res.end(await response.text());
}).listen(port, () => {
  console.log(`free-tier-reality-api listening on :${port}`);
});
