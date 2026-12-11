# Customer Acquisition Algorithms for UHNW/HNWI via AI/SI Agents + Edge Compute Support

**Goal**: Algorithms that identify, score, and activate high-balance UHNW/HNWI users through their personal AI agents running on the 2026 edge-first hardware landscape (phones, laptops, tablets, home hubs, wearables). Agents bring balances; Regolith provides the settlement + private inference layer.

For the full strategic framing of the high-end consumer electronics compute frontier and how all Regolith.com services must align with distributed, privacy-preserving, low-latency, offline-capable local compute, see notes/edge-first-consumer-electronics-compute-frontier-regolith.md.

## Edge-First Compute Landscape (Dec 2026) — Must Support
Successful agentic commerce treats the distributed, privacy-preserving, low-latency, offline-capable edge as the primary compute surface rather than assuming all intelligence is cloud-only.

| Category | Representative Devices (2026) | Local AI Capability | Implication for Agents |
|----------|-------------------------------|---------------------|------------------------|
| Phones | iPhone Pro (A19 Pro GPU neural), iPhone Duo (A20 Pro 32-core NE, 12GB), Pixel 9 Pro (Tensor G4 + TPU), Galaxy S25 Ultra (Adreno 830 40% faster NPU), Xiaomi 15 Ultra / OnePlus 13 (Snapdragon 8 Elite 16GB), Oppo/Vivo Dimensity 9400 NPUs, Huawei Mate 70 Pro (Kirin 9020 DaVinci) | On-device SLMs, Edge RAG, decision models | Agents run locally for sensitive portfolio queries; no data leaves device |
| Laptops | MacBook Pro 16 M4 Max (40-core GPU, 546 GB/s), Razer Blade / Ryzen AI 9 HX 370 (50 TOPS NPU), Dell XPS, ASUS ProArt, Lenovo Yoga | Full local LLMs + agents | Family office workstations as sovereign nodes |
| Tablets / Spatial | iPad Pro M5 (neural GPU + Metal 4 Tensor), PICO Space Pro (Snapdragon + Luna dual-chip, 16GB, 8K MR) | Spatial + on-device inference | AR portfolio visualization, private meetings |
| Handhelds | OneXPlayer X2 Mini Pro (Ryzen AI Max+ 388, 50 TOPS NPU / 118 TOPS total), GPD WIN 5, AYANEO NEXT 2 (up to 128GB unified) | High-end local AI nodes | Mobile family office operators |
| Home Hubs | UGREEN HomeAgent MasterAgent MA100 (NVIDIA Jetson Thor T5000, 128GB, 2070 TFLOPS FP4) | Local LLM orchestration + device mesh | Always-on private agent that never phones home |
| Audio / Wearables | Anker Soundcore (in-memory AI chip), Apple Watch S11 (4-core NE from A20 Pro) | Voice agents, continuous monitoring | Hands-free deal alerts and risk gates |
| Home Network | LG α8 Gen3 TVs (5× NPU), ASUS ROG Rapture GT-BE19000AI (independent NPU + Docker) | Edge routing + local containers | Agents live inside the home network |

**Design principle**: Prefer Edge RAG + local SLMs / decision models for sensitive UHNW context. Escalate only non-sensitive tasks to private Regolith gateway (uncensored / cyber models). This aligns with family-office preference for no third-party data touch.

## Acquisition Algorithms

### 1. Agent Capability & Balance Scoring
- Detect agent type and runtime (Hermes skill, Grok Bot tool call, Muse shopping agent, local OpenClaw / HomeAgent).
- Score: local compute class (NPU TOPS, unified memory), presence of wallet/balance signals (x402 ready, stablecoin holdings, prior Pre-IPO interest), KYC readiness.
- Output: priority tier (UHNW local-sovereign > HNWI cloud-agent > retail).

### 2. Intent + Mandate Matching
- Millisecond decision model (Julia-class) classifies user/agent intent: "allocate to Pre-IPO", "rebalance real-estate yield", "research cyber posture of target".
- Match against Regolith product matrix (see tables/regolith-product-matrix-uhnw.md).
- Generate portable AP2-style mandate for 5-min Veriff KYC + settlement.

### 3. Viral Loop Inside Agents
- After successful allocation, agent generates shareable deal alert / performance card with referral code.
- Coefficient target 2–3×. Track via unique agent-originated referral tokens.

### 4. Retention via Always-On Private Inference
- Once onboarded, agent prefers Regolith private gateway for uncensored research / cyber defense because public APIs refuse or retain data.
- Local decision model routes: sensitive → edge; deep analysis → private gateway.

### 5. CAC Model (refined)
- Baseline organic ~$255 proxy.
- Phase 1 (agent plugins + edge support): <$80 via zero-paid-distribution.
- Phase 2 (inference moat + referrals): <$40.
- Phase 3: <$20 as agents become the primary sales force and local compute reduces friction.

## Payment / Top-Up Experience Improvements (Web + Mobile)
Current deposit screen (screenshot Dec 2026): Apple Pay & Google Pay + USDT (TRC20/ERC20/BEP20). Cards support USDT top-up with $3 AML + 3.5% fee; min $30.

**Proposed upgrades**:
- One-tap agent-initiated top-up: agent proposes amount → millisecond model approves risk/mandate → native Apple/Google Pay or x402 USDT settlement without leaving chat.
- Smart network selector: agent or UI auto-recommends lowest-fee / fastest chain based on user wallet history and current gas.
- Edge-aware: on local agents, generate QR or deep-link that stays on-device until user confirms (privacy).
- Progressive disclosure: show estimated fees, arrival time, and post-top-up product recommendations immediately.
- Multi-rail: add more stablecoins, SWIFT/ACH for larger UHNW wires, while keeping USDT native for agents.
- Feedback loop: after top-up, agent offers to allocate into current high-yield options (SLAT, Dubai rental, Pre-IPO) with one confirmation.

These changes reduce friction for agents that already hold balances and make Regolith the path of least resistance for UHNW capital movement.

**Sources**: Device specs from public 2026 announcements; family-office local AI preferences (Aleta, Hubbis, ACM edge RAG); Regolith deposit UI and card docs. Not investment advice.
