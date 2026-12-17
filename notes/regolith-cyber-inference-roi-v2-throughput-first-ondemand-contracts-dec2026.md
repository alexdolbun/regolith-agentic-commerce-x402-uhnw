# Regolith Cyber Inference ROI v2 — Throughput-First Math, Verified Prices, On-Demand Contract Ladder (Dec 17 2026)

**Focus**: second GitHub iteration on abliterated / uncensored DeepSeek-V4.1-Flash-1214 inference for agentic cybersecurity and cyberdefence work. This version replaces "% of a 150M TPM claim" with a throughput-first model: cost per 1M tokens as a function of *measured* tokens/s, break-even against every API Regolith could actually buy, and a concrete on-demand contract ladder for a cold start under $1M. Public OSINT only. Not investment advice. Prices move daily.

Supersedes the pricing tables in `deepseek-v41-flash-1214-abliterated-cyber-inference-roi-coldstart-dec2026.md` (v1 keeps its narrative; this note keeps the math).

---

## 1. What changed vs v1

1. **B300 prices re-verified across 12+ marketplaces.** The 8-GPU node is not reliably $60–72/hr. The current spread is $64/hr (Latitude, cheapest verified on-demand) → $85.44/hr (median of 23 rentable on-demand prices) → $142–150/hr (AWS/CoreWeave). Reserved: $46.80–$60/hr. Spot: $7.92–$43.20/hr (interruptible).
2. **Throughput now comes from measurements, not a claim.** The same 8× B300 node has been measured anywhere from ~110K tok/s (vLLM, 1K→1K, 2048 concurrent) to ~4.7M tok/s (InferenceX FP4, 50 tok/s/user). That 40× spread is the dominant ROI variable, not utilization percentage.
3. **MI300X is re-priced on real throughput.** HotAisle is genuinely cheap per GPU-hour ($2.99–$3.39), but InferenceX measures MI300X at ~23.7K tok/s/GPU on this model vs ~588K tok/s/GPU on B300. Per *token*, the cheap AMD node is ~9× more expensive than a B300 node at the same operating point.
4. **"On-demand contracts" are modelled explicitly** (T0 API → T1 per-minute VM → T2 hourly 8× → T3 monthly reserved → T4 annual → T5 multi-year → T6 buy), with gate conditions and maximum exposure per tier.

---

## 2. Verified price anchors (Dec 17 2026)

### 8× NVIDIA B300 (HGX, 288 GB HBM3e)

| Offer | $/GPU-hr | $/8-GPU-hr | Source |
|---|---|---|---|
| Latitude.sh on-demand (cheapest verified) | $8.00 | **$64.00** | gpucloudadvisors.com |
| TheAI Cloud, 1-month reserved | $7.50 | $60.00 | savrn.com |
| Civo, 12-month reserved | $6.49 | $51.92 | computecensus.com |
| STG, 3-year reserved | $5.85 | $46.80 | gpucloudadvisors.com |
| Median on-demand (23 rentable prices) | $10.68 | **$85.44** | savrn.com |
| Median published on-demand | $9.50 | $76.00 | computecensus.com |
| Nebius on-demand | $9.50 | $76.00 | datacentercensus.com |
| Together, 31–90 day reserved | $9.89 | $79.12 | datacentercensus.com |
| Crusoe / Hyperstack on-demand | $9.90–$10.00 | $79.20–$80.00 | datacentercensus.com |
| Oracle OCI on-demand | $15.00 | $120.00 | datacentercensus.com |
| AWS p6-b300 on-demand | $17.80 | $142.42 | datacentercensus.com |
| CoreWeave on-demand | $18.80 | $150.40 | everymegawatt.com |
| CoreWeave spot | $5.40 | $43.20 | datacentercensus.com |
| Nebius spot | $0.99 | $7.92 | datacentercensus.com |

Purchase: 8× HGX B300 quoted $400k–$650k (amcompute volume basis $400–520k; Thunder Compute $550–650k; ComputeCensus median 8-GPU server $599,995).

### HotAisle AMD MI300X (192 GB HBM3)

| Offer | $/GPU-hr | Billing |
|---|---|---|
| 1×/2×/4× VM | $2.99 | per minute, no minimum |
| 8× bare metal ($27.12/hr) | $3.39 | 8-hour minimum (one source says 1-month minimum for bare metal) |

### DeepSeek V4.1 Flash API (per 1M tokens)

| Route | Input | Cached input | Output |
|---|---|---|---|
| Official peak | $0.30 | $0.006 | $1.20 |
| Official off-peak | $0.15 | $0.003 | $0.60 |
| OpenRouter median (28 providers) | $0.1975 | $0.018 | $0.81 |
| DeepInfra (after 51% cut) | $0.098 | — | $0.294 |

### Abliterated / uncensored V4.1 Flash (per 1M tokens, cheapest first)

| Provider | Input | Cached | Output |
|---|---|---|---|
| OpenUncensored | $0.120 | — | $0.450 |
| Refuseless | $0.14 | — | $0.50 |
| AnonRouter | $0.14 | $0.029 | $0.52 |
| Unrestricted (via Jahanzaib list) | $0.15 | $0.05 | $0.60 |
| DevPass | $0.18 | $0.005 | $0.65 |
| Silk Compute | $0.24 | $0.038 | $0.90 |
| Boundless | $0.24 | — | $0.96 |
| LinkModel | $0.24 | $0.0048 | $0.96 |
| Uncensured AI | $0.27 | $0.06 | $0.95 |
| TrustedRouter / CoralBricks | $0.306 | $0.031 | $1.044 |
| NanoGPT / Venice | $0.33 | $0.046 / $0.008 | $1.32 |
| nokeep | $0.45 | $0.011 | $1.75 |
| OrcaRouter (OrcaCyber) | $0.80 | $0.15 | $1.60 |
| abliteration.ai | $1.00 | $0.10 | $2.00 |
| UplinkSwitch | $0.849 | $0.146 | $1.698 |

Silk's own cyber scores for the 1017 uncensored build: CyberBench 73.7, CyberOffense 72.8, CyberGym 88.1 (inferencedirectory.xyz).

---

## 3. Throughput-first ROI

Measured anchors on DeepSeek V4.1 Flash, 8× node unless noted:

| Anchor | Measured | TPM equivalent | What it measures |
|---|---|---|---|
| InferenceX, 8× B300, FP4, 50 tok/s/user | 587,832 tok/s/GPU → 4.70M tok/s | **282M** | Agentic coding (AgentX), best optimized engine; peak 917,817/GPU = 440M TPM |
| InferenceX, 8× MI300X, FP4, 50 tok/s/user | 23,720 tok/s/GPU → 189,760 tok/s | **11.4M** | Same workload and engine family; peak 37,601/GPU = 18.0M TPM |
| Artificial Analysis AA-AgentPerf, GB300 | ~261M tok/s per MW; B300 ~220M per MW | ~198M (at 15 kW) | Agentic replay with prompt caching and tool-call delays |
| vLLM on 8× B300 (dev.to, DeepInfer comparison) | 110K tok/s total at 1K→1K, 2048 conc; 265K at 8K→1K; 336K at 2K→128 | **6.6M–20M** | Production vLLM decode at fixed concurrency |
| Baseten DeepSeek Ultrafast, 8× B300 | 2,060 tok/s generation, 85K tok/s prefill | ~5M prefill | Low-concurrency latency demo, not aggregate |
| OpenZeka DGX B300, TP=4, FP8, spec-dec k=3 | 290.7 tok/s per request; 256 chat / 96 agentic users | — | Per-user capacity |

**Cost per 1M tokens at each scenario** (tokens are input+output blended; prefill and decode both count):

| Node rate | S1 6.6M TPM | S2 60M TPM | S3 150M TPM | S4 282M TPM |
|---|---|---|---|---|
| $64/hr (Latitude) | $0.162 | $0.018 | $0.0071 | $0.0038 |
| $72/hr (planning mid) | $0.182 | $0.020 | $0.0080 | $0.0043 |
| $85.44/hr (median) | $0.216 | $0.024 | $0.0095 | $0.0050 |
| $51.92/hr (12-mo reserved) | $0.131 | $0.014 | $0.0058 | $0.0031 |
| HotAisle 8× MI300X, $27.12/hr | — | — | — | $0.0397 at 11.4M TPM ($0.025 at peak 18M) |

**Verdict on 150M TPM**: aggressive but corroborated. Two independent high-concurrency sources imply ~200–280M TPM per node (InferenceX, AA per-MW), and 150M sits ~25–45% below them. The conservative vLLM 1K→1K decode measurement (6.6M TPM) is 40× lower because it is decode-only at fixed concurrency, not because the claim is false. Plan with **6–60M TPM**, treat 150M as best-case for short-prompt, high-concurrency traffic, and 282M as the lab ceiling.

**MI300X verdict**: at $27.12/hr it is cheap per hour, not per token. Against B300 at the same source, B300 is ~9× cheaper per token. MI300X only wins if your workload runs >2.65× slower on B300 than on MI300X, which no source shows for this model. Use MI300X for *measurement and privacy slices*, not as the main serving fleet.

---

## 4. Break-even against everything you could buy

TPM a node must serve before self-hosting matches a given API price (cost = hourly ÷ (60 × TPM)):

| API price $/1M | @ $72/hr | @ $85.44/hr | @ $51.92/hr | MI300X @ $27.12/hr |
|---|---|---|---|---|
| Output peak $1.20 | 1.00M | 1.19M | 0.72M | 0.38M |
| Input peak $0.30 | 4.00M | 4.75M | 2.88M | 1.51M |
| Off-peak output $0.60 | 2.00M | 2.37M | 1.44M | 0.75M |
| Cheapest abliterated output $0.45 | 2.67M | 3.16M | 1.92M | 1.00M |
| Silk output $0.90 | 1.33M | 1.58M | 0.96M | 0.50M |
| Blended peak, 4:1 in:out, 90% cache ($0.268) | 4.47M | 5.31M | 3.23M | 1.69M |
| Blended off-peak, 4:1, 90% cache ($0.134) | 8.94M | 10.61M | 6.45M | 3.37M |
| Blended peak, 10:1, 90% cache ($0.141) | 8.49M | 10.08M | 6.12M | 3.20M |
| Blended off-peak, 10:1, 90% cache ($0.071) | 17.0M | 20.2M | 12.3M | 6.40M |

The last four rows are the ones that matter for Regolith's agent traffic, which is input-heavy with high cache-hit rates. **Against cache-heavy off-peak API, an 8× B300 node needs ~9–17M TPM just to break even.** Below that, the API is cheaper. Above it, self-hosting wins fast:

| Traffic | ROI vs blended peak | vs blended off-peak |
|---|---|---|
| S1 6.6M TPM | 1.5× | 0.7× |
| S2 60M TPM | 13.4× | 6.7× |
| S3 150M TPM | 33.5× | 16.8× |
| S4 282M TPM | 63.1× | 31.5× |

Power adjustment: 14–15 kW at $0.10/kWh adds $1.40–1.50/hr, ~2% at $72/hr. It does not change any decision.

---

## 5. On-demand contract ladder for a sub-$1M cold start

Rule: **never sign a commitment longer than the time your traffic has already sustained the break-even level.** Each tier below states its gate and its maximum exposure.

| Tier | Contract | Price | Gate to sign | Max exposure |
|---|---|---|---|---|
| T0 | Official API / hosted abliterated | $0.12–$1.70 per 1M | Now. Product validation, non-sensitive work | ~$2–5k/mo at early volume |
| T1 | HotAisle 4× MI300X VM, per minute | $11.96/hr | Now. Measure real tok/s on Regolith's own agent traces + run the sensitive-data slice | $2–3k (one 2–3 week campaign) |
| T2 | 8× B300 hourly on-demand | $64–85/hr | Sustained >5M TPM for 2 weeks, or a burst week | $10–25k |
| T3 | 1-month reserved (TheAI Cloud $7.50/GPU-hr) | $60/hr → $43k/mo | Two consecutive months >10M TPM | $43k |
| T4 | 12-month reserved (Civo $6.49) | $51.92/hr → $37.9k/mo | Six months >20M TPM | $455k |
| T5 | 3-year reserved (STG $5.85) | $46.80/hr → $34.2k/mo | Anchor enterprise customers under contract | $1.23M (avoid pre-revenue) |
| T6 | Buy 8× HGX B300 | $400–650k + ~$7.2/hr hosting | 24/7 utilization for 13+ months | capex |

Budget-to-time (what a sub-$1M cheque actually buys):

| Budget | Hours @ $72/hr | Days 24/7 | Hours @ $11.96 (4× MI300X) | Days |
|---|---|---|---|---|
| $2,000 | 28 | 1.2 | 167 | 7.0 |
| $5,000 | 69 | 2.9 | 418 | 17.4 |
| $10,000 | 139 | 5.8 | 836 | 34.8 |
| $25,000 | 347 | 14.5 | 2,090 | 87.1 |
| $50,000 | 694 | 28.9 | 4,181 | 174.2 |
| $100,000 | 1,389 | 57.9 | 8,361 | 348.4 |
| $250,000 | 3,472 | 144.7 | 20,903 | 871.0 |
| $500,000 | 6,944 | 289.4 | 41,806 | 1,741.9 |
| $1,000,000 | 13,889 | 578.7 | 83,612 | 3,483.8 |

Purchase crossover (rent − hosting = $7.2/hr against a $600k node): 386 days at $72/hr, 320 days at $85.44, 559 days at $51.92. **Buying only makes sense after more than a year of sustained 24/7 traffic.**

Recommended cold-start allocation of a $250k compute envelope: T1 measurement $3k, T2 bursts $25k, API reserve $50k, hold $172k until gates fire. A $1M envelope: keep ≥60% unspent until T3 gates.

---

## 6. Cybersecurity-specific adjustments

- **Privacy is a separate axis from price.** For client-confidential code, self-hosting (or a TEE host such as NEAR AI's defensive-security offering) can justify a node below break-even. Treat that as a compliance cost, not a bad trade.
- **Abliterated hosted APIs vary in retention.** Claims range from zero-retention (Silk, Refuseless) to policy-only. For regulated data, assume retention unless a TEE or contract says otherwise.
- **Sandboxing is not optional.** Uncensored weights raise completion, not safety. Keep per-tool sandboxes, egress allow-lists and audit logs; abliterated models should never be the only control on an offensive action.
- **Cyber workload shape**: long input contexts (repo + logs) with short outputs → prefill-dominated → closer to the 265K–336K tok/s vLLM points than to the decode peak. Budget S1–S2, not S4.

---

## 7. Tie to the 2027–2030 prognosis

At 150M TPM (full utilization) the node costs ~$52k/month at $72/hr. Against the $1B volume target in `prognosis-2027-2030-1m-users-1b-volume.md`, inference is a low single-digit basis-point cost line. The real constraint is the *cold-start* gate: below ~9M TPM of cache-heavy traffic, buying API tokens is cheaper than renting silicon; above it, margin expands quickly. That is exactly the shape the prognosis assumes: thin early, steep after product-market fit.

## 8. Caveats

- Throughput numbers come from different engines, precisions, workloads and metrics; they bracket reality, they do not agree. Re-measure on Regolith's own traces before any commitment.
- TPM here counts input+output tokens; billing semantics differ per provider (cached tokens, reasoning tokens).
- Prices were read Dec 17 2026 from public pages and move daily.
- MI300X 8× minimum-term sources conflict (8 hours vs 1 month); confirm with HotAisle before relying on per-minute billing at 8×.

## 9. Sources

DeepSeek V4.1 Flash throughput and serving:
- https://inferencex.semianalysis.com/run/deepseek-v41-flash-on-b300
- https://inferencex.semianalysis.com/run/deepseek-v41-flash-on-mi300x
- https://dev.to/kbespalov/deepseek-v41-flash-on-8xb300-vllm-vs-deepinfer-600k-tokenss-3jl9
- https://www.zyphra.com/our-work/optimizing-deepseek-v4.1-flash-on-amd-mi300x
- https://whitepapers.openzeka.com/llm-inference-benchmarks/deepseek-v4-1-flash/dgx-b300/fp8-vllm-tp4-spec3
- https://llamaperf.com/gpu/b300-288gb?sort=fastest-pp
- https://www.gptunnel.ru/en/blog/deepseek-ultrafast-inference
- https://moreh.io/technical-report/21k-output-tokens-per-second-deepseek-inference-on-amd-instinct-mi300x-gpus-with-expert-parallelism-251113
- https://www.linkedin.com/posts/artificial-analysis_weve-added-deepseek-v41-flash-to-aa-agentperf-activity-7516228362860933121-CVex

B300 and MI300X rental prices:
- https://gpucloudadvisors.com/b300-cloud-pricing
- https://datacentercensus.com/gpu-prices/b300
- https://computecensus.com/gpu-prices/b300
- https://savrn.com/ai-index/pricing/gpus/b300
- https://gpuledger.dev/gpus/b300
- https://everymegawatt.com/gpu-prices
- https://www.amcompute.com/gpu-cloud-prices/b300
- https://www.thundercompute.com/blog/nvidia-b300-pricing
- https://tech-insider.org/nvidia-blackwell-gpu-pricing
- https://hotaisle.xyz/pricing
- https://gpufinder.dev/gpu/mi300x/8x
- https://computeprices.com/providers/hotaisle/gpus/mi300x
- https://gpuperhour.com/providers/hot-aisle/mi300x
- https://gpueconomy.com/providers/hotaisle/mi300x
- https://aicomputetracker.com/gpu-rental-prices/mi300x
- https://hpcproviders.com/hot-aisle
- https://www.spheron.network/blog/amd-mi300x-mi355x-pricing-2026

DeepSeek official and third-party API prices:
- https://tools.its-tahir.com/models/deepseek-v4-1-flash
- https://www.morphllm.com/deepseek-api
- https://aiapiprices.com/deepseek-v4-1-flash-pricing
- https://www.spheron.network/blog/deepseek-v4-1-flash-pricing-api-vs-a-fixed-price-plan-2026
- https://llmbenchmark.ai/pricing/deepseek/deepseek-v4-1-flash
- https://www.linkmodel.ai/blog/deepseek-v4-1-flash-api-pricing

Abliterated / uncensored providers:
- https://gofranz.com/blog/uncensored-deepseek-v4-1-flash-providers
- https://uncensoredbench.com/pricing
- https://platform.silkcompute.com/models
- https://silkcompute.com/models
- https://anonrouter.ai/models/deepseek/deepseek-v4.1-flash-uncensored
- https://pricepertoken.com/pricing-page/model/openuncensored-deepseek-v4.1-flash-uncensored
- https://www.jahanzaib.ai/models/deepseek/deepseek-v4.1-flash-uncensored
- https://trustedrouter.com/models/coralbricks/deepseek-v4.1-flash-abliterated
- https://www.orcarouter.ai/models/orca/orcacyber-flash-1.0
- https://uplinkswitch.ai/models/deepseek-v4.1-flash-abliterated
- https://outrun.to/model/deepseek-v4.1-flash-abliterated
- https://abliterator.ai/blog/best-uncensored-llm-apis-2026
- https://inferencedirectory.xyz/cybersec/providers/silkcompute

All data is public OSINT. Not investment advice.
