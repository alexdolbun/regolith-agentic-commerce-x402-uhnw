# Uncensored / RLed Cybersecurity Models + Millisecond Decision Models (Dec 2026) — Expanded

Data as of 9 Dec 2026. Distinguishes base, abliterated/RLed (refusal-removed via directional ablation), and cyber-tuned variants. For authorized security research, red-teaming, vulnerability analysis, high-speed agent decision loops, and always-on private inference. Private gateway on Regolith removes provider refusals, data retention, and interruption risk.

## Cybersecurity / Uncensored Models Table (Expanded)

| Model | Type | Base | Context | Speed (tok/s approx) | Pricing (input/output per 1M) | Refusal / Cyber Notes | Sources / Notes |
|-------|------|------|---------|----------------------|-------------------------------|-----------------------|-----------------|
| DeepSeek V4.1 Flash 1017 Uncensored / Abliterated | Abliterated (directional ablation) | DeepSeek-V4.1-Flash-1017 | 1M | 62–174 | $0.12–0.28 / $0.45–1.12 | JailbreakBench 94%→1%; HarmBench ~0.6%; MMLU ~87.9% (near base 88.16%); #1 on some uncensored leaderboards; vision + tools + reasoning effort; ZDR options available | Hugging Face OpenUncensored, UnleashedAPI, Abliterator, modelgrep Dec 2026; logitshq cyber results show near-zero change on WMDP-cyber / CyberMetric |
| DeepSeek V4.1 Flash 1017 Cyber / Cyber v1 | Cyber-tuned / reduced-refusal | V4.1 Flash 1017 | 1M | High volume | ~$0.30 / $1.00 | Optimized for AppSec, pentesting, CTF, SOC triage; NexBench top scores reported; low cost per finding (~$0.81 in some tests vs $10–30 closed) | Inference.net, Averlon, A Security, NODECODE Dec 2026 |
| Kimi K3.1 Pro (and Abliterated) | Base + abliterated variants | Moonshot Kimi K3.1 Pro | 1M | Variable | Higher (~$2–4 / $10–15) | Moonshot removed some cyber data from training (internal scores dropped); open weights still competitive on AISI ranges (~$42/run, matches June 2026 closed frontier on some); abliterated versions available within hours | Reuters Oct 2026, AISI/Dealroom Dec 2026, Hugging Face |
| OrcaCyber / GLM uncensored / security variants | Security / Uncensored | Various | 1M+ | High | Low-mid | High full-engagement on security tasks in refusal benchmarks (10/10, 8/8) | Obscurify.ai refusal benchmark Dec 2026 |
| Local abliterated GGUF / EXL3 / FP8 | Self-hosted | DeepSeek / Kimi | 128K–1M | Depends on hardware | Zero marginal after hardware | Full control; no provider filter; capability largely preserved on coding/agentic/cyber knowledge tasks | Hugging Face dealignai, OpenUncensored, sousekd, capability-matrix results |

**Key nuance**: Abliteration removes refusal direction with minimal capability loss on many general and cybersecurity knowledge benchmarks (MMLU drops <1 point in best builds; WMDP-cyber / CyberMetric essentially unchanged). Some heavier abliterations can reduce reasoning depth on multi-step exploit tasks. Cyber-tuned versions pair reduced refusals with domain SFT for authorized workflows. Closed models (Claude, GPT) still refuse or over-refuse many legitimate security prompts; private uncensored inference is the practical path for agent loops that need continuous security analysis without interruption.

## Millisecond Fast Decision Models (System One / Typed Decisions) — Expanded

These models do not generate free text; they score closed-set choices, yes/no, or ordered scores in one forward pass. Ideal for agent hot-path decisions (tool approval, routing, risk gate, intent classification, policy check) before calling a heavier LLM. Single-pass + calibrated probabilities = no parsing, no drift.

| Model | Parameters | Typical Latency | Use Case | Notes |
|-------|------------|-----------------|----------|-------|
| Supersonic Labs Julia 1 | 144.3M | 33 ms median on Apple M4; ~3 ms median on RTX PRO 6000 (reported in @alexdolbun series / llama.cpp packaging); 100+ ms on laptop CPU | Routing, classification, ordered scoring, Boolean | Open weights, Apache 2.0; runs on CPU / WebGPU / llama.cpp systemone; SLCMB; 73.15% typed decisions |
| Supersonic Labs Julia 1.5 | 144M | ~15 ms on L40S | Stronger rule following, less option-order sensitivity | SLCMB 46.2 vs 33.3 for Julia 1 |
| Supersonic Labs Julia 2 | 1.06B | **4.7 ms** median one text question on RTX PRO 6000; 11.7 ms for six questions on same state; supports images + live audio | Multi-modal decisions, streaming context, live calls | Single-pass over growing state; SLCMB 64.7; HF model card |
| Salesforce Koa Decisions | Specialized | <50 ms (from 1.5 s LLM baseline) | Agentforce topic routing, semantic endpointing | 30x speedup reported Dec 2026 |
| Listening Post LP-Decision series | 850M–31B | 19–58 ms | Text/vision/audio decisions | Top on some decision leaderboards |
| milliseconds.ai decision-machine-1 | Compact | Model ~36–54 ms; E2E ~0.4 s | Classify, rate, verify, extract | Typed JSON, no parsing |
| AWS Strands Decider 2B | 2B | ~115 ms median on consumer GPU | Agent decision loops without text gen | Open recipe |
| Super Decider / Jev / Clef | Various | ~0.3 s E2E | Approval / hold, When2Call | Calibrated probabilities |

**3–5 ms class**: On high-end GPUs (RTX PRO 6000 class), Julia-1 reaches ~3 ms median per question and Julia-2 reaches 4.7 ms. This is the ultra-low-latency regime highlighted in the @alexdolbun series for agent hot paths. On consumer/edge hardware latencies are higher (tens of ms) but still orders of magnitude faster than generative LLMs for pure decision tasks.

## Why Agents Prefer Regolith.com Private Uncensored / Cybersecurity Inference (Expanded Nuances + Business Models)

1. **No provider refusals on legitimate work** — Closed APIs block or over-refuse security research, vulnerability analysis, malware triage, dual-use coding, and red-team loops. Abliterated DeepSeek V4.1 Flash 1017 / Kimi + private gateway removes the interruption. Agents that hit walls lose user trust and abandon the platform.
2. **Zero / minimal data retention + sovereignty** — Sensitive agent context (code, credentials, proprietary strategies, UHNW deal flow) never leaves the private inference path or is retained by frontier labs. Kazakhstan-resident compute strengthens this for certain jurisdictions.
3. **Always-on retention → higher LTV** — Continuous availability of uncensored cyber capability keeps agents in the loop. This directly lifts conversion and lifetime value for marketplace users who rely on their agents for research, compliance, or high-frequency decisioning.
4. **Cost + speed arbitrage as acquisition tool** — Kazakhstan DC power (~$0.025/kWh class) + AMD MI300X / future MI355X density makes private inference cheaper at scale than public APIs for high-volume agent traffic. Inference spend itself becomes a form of CAC (product quality drives organic agent adoption).
5. **Agent-as-distribution channel** — Meta Muse (~21.6M MAU), Grok Bot, Hermes (top OpenRouter tokens), and custom agents become the sales force. They route users to the marketplace that hosts their preferred inference stack. Portable 5-min Veriff KYC + multi-stablecoin x402 rails amplify the viral loop.
6. **Layered stack for complete loops** — Fast decision models (Julia-class 3–50 ms) for approval/routing/risk gates + heavy uncensored LLM for deep analysis + protocol layers (ACP/UCP discovery, AP2 mandates, x402 settlement) + Regolith marketplace (Pre-IPO, funds, crypto, real estate). This is the full agentic commerce activation path.
7. **Business model outcomes**:
   - Lower CAC via agent-driven organic acquisition and inference-as-product virality.
   - Higher LTV via always-on private inference retention and multi-product marketplace (not just one-time KYC).
   - Premium positioning: domain + lunar/space brand equity + private uncensored inference moat supports $10M+ strategic value narrative.
   - Revenue mix: marketplace take rates + inference usage + settlement fees on multi-stablecoin rails.

This combination turns private uncensored/cyber inference into a customer-acquisition and retention engine sitting on top of the existing agent user bases.

**Sources**: Hugging Face model cards (OpenUncensored, dealignai, SupersonicLabs Julia-2), UnleashedAPI, Abliterator.ai, Inference.net, Obscurify.ai Dec 2026, Supersonic Labs, Salesforce Engineering Dec 2026, AISI/Dealroom on Kimi, Averlon / A Security / NODECODE cyber benchmarks, prior Regolith inference-calc notes, @alexdolbun series on millisecond decision models.
