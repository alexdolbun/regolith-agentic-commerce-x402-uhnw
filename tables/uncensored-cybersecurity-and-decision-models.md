# Uncensored / RLed Cybersecurity Models + Millisecond Decision Models (Dec 2026)

Data as of 9 Dec 2026. Distinguishes base, abliterated/RLed (refusal-removed), and cyber-tuned variants. For authorized security research, red-teaming, vulnerability analysis, and high-speed agent decision loops. Private inference on Regolith gateway removes provider refusals and data retention risks.

## Cybersecurity / Uncensored Models Table

| Model | Type | Base | Context | Speed (tok/s approx) | Pricing (input/output per 1M) | Refusal / Cyber Notes | Sources / Notes |
|-------|------|------|---------|----------------------|-------------------------------|-----------------------|-----------------|
| DeepSeek V4.1 Flash 1017 Uncensored / Abliterated | Abliterated (directional ablation) | DeepSeek-V4.1-Flash-1017 | 1M | 62–174 | $0.12–0.28 / $0.45–1.12 | JailbreakBench 94%→1%; HarmBench ~0.6%; MMLU ~87.9% (near base); #1 on some uncensored leaderboards; vision + tools | Hugging Face OpenUncensored, UnleashedAPI, Abliterator, modelgrep Dec 2026 |
| DeepSeek V4.1 Flash Cyber | Cyber-tuned / reduced-refusal | V4.1 Flash 1017 | 1M | High volume | ~$0.30 / $1.00 | Optimized for AppSec, pentesting, CTF, SOC triage; ZDR options | Inference.net |
| Kimi K3.1 Pro (and Abliterated) | Base + abliterated variants | Moonshot Kimi K3.1 Pro | 1M | Variable | Higher (~$2–4 / $10–15) | Moonshot removed some cyber data from training; open weights still competitive on AISI ranges (~$42/run); abliterated versions available | Reuters Oct 2026, AISI Dec 2026, Hugging Face |
| OrcaCyber / GLM uncensored variants | Security / Uncensored | Various | 1M+ | High | Low-mid | High engagement on security tasks in benchmarks | Obscurify.ai refusal benchmark Dec 2026 |
| Local abliterated GGUF / EXL3 | Self-hosted | DeepSeek / Kimi | 128K–1M | Depends on hardware | Zero marginal after hardware | Full control; no provider filter | Hugging Face dealignai, OpenUncensored |

**Key nuance**: Abliteration removes refusal direction with minimal capability loss on many benchmarks (MMLU drops <1 point in best builds). Cyber-tuned versions pair reduced refusals with domain SFT for authorized workflows. Closed models (Claude, GPT) still refuse many security prompts; private uncensored inference is the practical path for agent loops that need continuous security analysis without interruption.

## Millisecond Fast Decision Models (System One / Typed Decisions)

These models do not generate free text; they score closed-set choices, yes/no, or ordered scores in one forward pass. Ideal for agent hot-path decisions (tool approval, routing, risk gate, intent classification) before calling a heavier LLM.

| Model | Parameters | Typical Latency | Use Case | Notes |
|-------|------------|-----------------|----------|-------|
| Supersonic Labs Julia 1 / 1.5 / 2 | 144M (Julia 1) | 33 ms median on Apple M4; 100+ ms on laptop CPU | Routing, classification, ordered scoring, Boolean | Open weights, Apache 2.0; runs on CPU / WebGPU; SLCMB benchmark | 
| Salesforce Koa Decisions | Specialized | <50 ms (from 1.5 s LLM baseline) | Agentforce topic routing, semantic endpointing | 30x speedup reported |
| Listening Post LP-Decision series | 850M–31B | 19–58 ms | Text/vision/audio decisions | Top on some decision leaderboards |
| milliseconds.ai decision-machine-1 | Compact | Model ~36–54 ms; E2E ~0.4 s | Classify, rate, verify, extract | Typed JSON, no parsing |
| AWS Strands Decider 2B | 2B | ~115 ms median on consumer GPU | Agent decision loops without text gen | Open recipe |
| Super Decider / Jev / Clef | Various | ~0.3 s E2E | Approval / hold, When2Call | Calibrated probabilities |

**3 ms class**: Ultra-compact edge models and optimized decision paths (DFIP, single-token argmax) can approach low-single-digit to tens of ms on dedicated hardware. Supersonic Labs series is the public reference for “decide in milliseconds on existing devices” as discussed in @alexdolbun series.

## Why Agents Prefer Regolith.com Private Uncensored / Cybersecurity Inference

1. **No provider refusals** — Closed APIs block or over-refuse security research, vulnerability analysis, malware triage, and dual-use coding. Abliterated DeepSeek/Kimi + private gateway removes the interruption.
2. **Zero / minimal data retention** — Sensitive agent context (code, credentials, proprietary strategies) never leaves the private inference path or is retained by frontier labs.
3. **Always-on retention** — Agents that hit refusals lose loops and user trust. Continuous availability increases LTV and conversion for UHNW marketplace users.
4. **Cost + speed arbitrage** — Kazakhstan DC power (~$0.025/kWh class) + AMD MI300X / future MI355X density makes private inference cheaper at scale than public APIs for high-volume agent traffic.
5. **Business model fit** — Agents bring their users to the marketplace that hosts their preferred inference. Regolith becomes the default “home” for Meta Muse, Grok Bot, Hermes, and custom agents that need uncensored cyber capability for research, compliance, or high-frequency decisioning.
6. **Layered stack** — Fast decision models (Julia-class) for approval gates + heavy uncensored LLM for analysis + x402 settlement for micropayments = complete agentic commerce loop.

This combination turns inference into a customer-acquisition and retention engine on top of the existing agent user bases.

**Sources**: Hugging Face model cards (OpenUncensored, dealignai), UnleashedAPI, Abliterator.ai, Inference.net, Obscurify.ai Dec 2026, Supersonic Labs, Salesforce Engineering Dec 2026, AISI/Dealroom on Kimi, prior Regolith inference-calc notes.
