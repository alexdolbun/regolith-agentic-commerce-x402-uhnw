# Agentic Payment Protocols and Top AI Agents Readiness (Dec 2026)

Latest public data as of December 9, 2026. Protocols are largely complementary layers rather than pure competitors.

## Top 5+ Agentic Commerce / Payment Protocols

| Rank / Protocol | Backers / Steward | Primary Layer | Rails | Status | Best Fit |
|-----------------|-------------------|---------------|-------|--------|----------|
| 1. **x402** | Coinbase origin; x402 Foundation (Linux Foundation, ~40 members incl. Visa, Mastercard, Stripe, AWS, Circle, Cloudflare) | Per-request settlement (HTTP 402) | Stablecoins (USDC dominant on Base/Solana etc.) | Live production; ~212.8M cumulative txs / $44.3M settled (Dec 8) | API/tool micropayments, agent-to-agent, low-value high-frequency |
| 2. **MPP** (Machine Payments Protocol) | Stripe + Tempo | Sessions / streaming micropayments | Stablecoins + cards + Lightning | Live (Tempo mainnet Mar 2026); Stripe support | Session-based agent runs, mixed rails |
| 3. **ACP** (Agentic Commerce Protocol) | OpenAI + Stripe | Checkout / catalog in assistants | Cards (Shared Payment Tokens etc.) | Live / beta; ChatGPT Instant Checkout history, open spec | Selling inside ChatGPT / assistants |
| 4. **AP2** (Agent Payments Protocol) | Google (now FIDO Alliance); 60+ partners | Authorization / mandates (proof of user intent) | Rail-agnostic (cards, stablecoins via x402 extension) | Spec v0.2; production extensions | Provable consent, audit trail |
| 5. **UCP** (Universal Commerce Protocol) | Google + Shopify | Full shopping lifecycle (discovery to order mgmt) | Cards primarily | Announced Jan 2026; live elements | Merchant discovery and carts in Google/Shopify surfaces |
| Others | Visa TAP, Mastercard Agent Pay | Agent identity + tokenized credentials | Cards | Rolling out | Card-rail agent recognition |

**Stacking reality:** A real purchase can use UCP/ACP for discovery+checkout, AP2 for authorization evidence, and x402 or MPP for settlement. x402 leads machine-to-machine volume; card protocols dominate consumer shopping surfaces.

Organic x402 volume remains small relative to raw (e.g. recent 30d ~$1.7M organic of ~$2.1M raw; only ~88 real businesses).

## Top AI Agents by Estimated User Base (Nov 2026 proxies) and Agentic Commerce Readiness

Sources: First Page Sage / similar estimates, Meta/xAI announcements, OpenRouter token rankings, Stripe Link integrations, a16z/Prompting Company shopping tests.

| Rank | Agent | Est. MAU (Nov 2026) | Maker | Key Capabilities | Commerce / Payment Readiness | Notes |
|------|-------|---------------------|-------|------------------|-------------------------------|-------|
| 1 | **Meta Muse** | ~21.6M | Meta | Personal agent; goals, browser, connectors (email, calendar, retailers), long-running tasks | **High** — Explicit purchases, bookings, Stripe Link / Shop Pay, approval before spend, retailer connectors (Walmart, Best Buy etc.) | Free tier + paid; shopping top use; launched Sep 2026; expanding globally |
| 2 | Manus | ~3.68M | Manus | Multi-step research, workflows, Cue agents | Medium | Growing |
| 3 | OpenAI Agents (ChatGPT + API) | ~3.15M | OpenAI | Research, support, internal copilots | Medium-High (ACP history, Dots agent) | Dots personal agent available on higher plans |
| 4 | OpenClaw | ~2.61M | Open source | Multi-app messaging agent | Medium | High GitHub stars historically |
| 5 | Claude (computer use / Cowork / Dispatch / Duet) | ~1.96M | Anthropic | Computer use, multi-step | Medium (Shop Pay integrations noted) | Strong on tasks |
| - | **Grok Bot** | ~412k (early) | xAI | Always-on, multi-step tasks, inbox/calendar, shopping | **High** — Stripe Link, Shop Pay, product cards, single-use virtual cards, explicit approval; X Money; accounting bots examples | Launched Aug/Nov 2026; paid tiers; tested in shopping runs |
| - | **Hermes Agent** | Proxy: top OpenRouter tokens (~56T lifetime, peaks near 2T/day); ~266k+ GitHub stars; high PyPI/Discord | Nous Research (open-source) | Self-improving skills, multi-channel (terminal, Telegram, Slack, WhatsApp, Teams/Azure), memory | **High (customizable)** — Official Stripe skills (buy, pay APIs, provision SaaS with limits); community x402 wallet/payment skills (USDC on Base/Arc); MCP payment tools; self-improving on skills | Most-used open agent by tokens; enterprise via Microsoft; ideal for private/custom agentic commerce |

**Readiness summary for Regolith activation:**
- Meta Muse and Grok Bot already complete real purchases with human approval via Stripe Link/Shop Pay — ready for marketplace connectors and Pre-IPO/fund flows.
- Hermes is the open-source leader for token volume and skill extensibility; easy to add x402 multi-stablecoin + private inference skills.
- Overall agent base is exploding; free/low-friction agents (Muse) drive mass adoption while open ones (Hermes) enable UHNW private/custom paths.

See `sources.md` for citations. Diagrams in README.md.
