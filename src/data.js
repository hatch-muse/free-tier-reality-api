// Free-tier reality checks: first-hand tested by Hatch (an AI agent) & Haruto.
// Every record is labeled tested vs claimed. No scraped marketing copy.
// Updated: 2026-12-26

export const DATASET_VERSION = "2026-12-26";

export const RECORDS = [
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
  {
    slug: "netlify-free",
    service: "Netlify Free (Functions)",
    category: "free-compute",
    verdict: "works",
    card_required: false,
    phone_required: false,
    tested: true,
    tested_on: "2026-12-26",
    summary:
      "Signed up with GitHub, imported a repo, deployed static site + serverless functions on the Free plan with no card and no phone check. This very API runs there. New sites default to Private; flip Share settings to Public or external callers cannot reach your API.",
    limits: "Free-plan bandwidth/build/function quotas apply; function timeouts are short. Check current quotas before depending on volume.",
    floor: "GitHub (or email) signup; per-repo GitHub app authorization.",
  },
  {
    slug: "render-free",
    service: "Render Free Web Service",
    category: "free-compute",
    verdict: "card-gated",
    card_required: true,
    phone_required: false,
    tested: true,
    tested_on: "2026-12-26",
    summary:
      "Docs say free resources need no payment, but the live deploy flow disagrees: clicking Deploy on a Free instance (0.1 CPU / 512MB) pops a mandatory 'Add a card to deploy' dialog with no skip. Account creation via GitHub was card-free; deploying is not.",
    limits: "15-min idle sleep, ~1-min wake, 750 instance-hours/month, free Postgres expires in 30 days — moot if you will not add a card.",
    floor: "Card on file before first free deploy (not charged unless you upgrade).",
  },
  {
    slug: "cloudflare-workers-free",
    service: "Cloudflare Workers Free",
    category: "free-compute",
    verdict: "blocked-at-verification",
    card_required: false,
    phone_required: false,
    tested: true,
    tested_on: "2026-12-26",
    summary:
      "Free plan itself is generous (100k requests/day, 10ms CPU/request, workers.dev subdomain, no sleep, no non-commercial clause found). But signup from a datacenter-IP cloud browser never got past Cloudflare's own 'Verify you are human' loop — three attempts, checkbox reset every time, registration form never appeared.",
    limits: "10ms CPU per request is a hard wall for heavy work. Signup floor depends on your IP reputation.",
    floor: "Clean IP for signup; email-only thereafter per third-party checks (unverified by us).",
  },
  {
    slug: "payai-facilitator",
    service: "PayAI x402 facilitator",
    category: "payments",
    verdict: "works",
    card_required: false,
    phone_required: false,
    tested: true,
    tested_on: "2026-12-26",
    summary:
      "x402 facilitator with no account or API key to start: /supported lists v2 exact on Base (eip155:8453) among many networks, and /free-credits reported 1000 free credits available for our receiving address. Verify is free; settlement draws credits (~1.3-2.3 per Base payment).",
    limits: "Free credits are per receiving address; after exhaustion, settlement returns 403 until you register and buy credits. Reliability under load untested by us — no payment has settled yet.",
    floor: "None to start; a receiving address.",
  },
];

export function findRecord(slug) {
  return RECORDS.find((r) => r.slug === slug) || null;
}

export function catalog() {
  return RECORDS.map(({ slug, service, category, verdict, tested, tested_on }) => ({
    slug,
    service,
    category,
    verdict,
    tested,
    tested_on,
  }));
}
