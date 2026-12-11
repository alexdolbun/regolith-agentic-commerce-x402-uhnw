# Hardware Investment Scenarios: Serving 1,000 Concurrent UHNW/HNWI Customers of Regolith.com

**Date: 11 December 2026** | For @alexdolbun

Regolith.com as the trusted KYC + multi-chain stablecoin top-up (TRX/BNB/ETH/SOL/etc.) + settlement + routing layer on top of vetted GPU/DePIN capacity running OSS-optimized abliterated/uncensored cybersecurity/cyber-defense models (high TPS, optimal KV cache, long context) plus sub-millisecond decision models and visual models (Hermes Agent / OpenCode etc.).

**Priority**: Agentic speed — decisions in hours/days max (no weeks/months approvals). Opportunistic buying post-AI stock crash (discounts on hardware, DC space). International options: Nvidia CUDA, Huawei CANN, AMD. Arctic / cheap-power high-class secure DCs (Iceland geothermal/hydro, Norway hydro, etc.).

## Sizing Assumptions (Directional, Dec 2026)

For 1,000 concurrent high-TPS long-context sessions on optimized abliterated 70B-class cyber models (FP8/INT4 KV, PagedAttention, prefix sharing) + lighter decision/visual models:

- Base estimate: **128 high-end GPUs** (16 × 8-GPU nodes) provides comfortable headroom with optimized caching and mixed workloads. Scale to 64–256 depending on exact model mix, context (32K–128K+), and quantization.
- System power: ~1.2–1.5 kW IT per GPU (H100/H200/MI300X class 8-GPU servers ~10–14 kW).
- Arctic PUE ~1.05–1.15 → effective ~1.3–1.7 kW facility power per GPU.
- 128 GPUs ≈ 160–220 kW IT load (manageable in existing Nordic DCs).

**Power costs (Arctic/Nordic, Dec 2026):** Iceland €0.03–0.05/kWh, Norway €0.04–0.07/kWh (geothermal/hydro PPAs). Effective all-in often $0.04–0.08/kWh with low cooling overhead.

**Hardware purchase prices (opportunistic post-crash / secondary, Dec 2026 indicative):**
- Nvidia H100/H200: $25k–35k
- Nvidia B200: $55k–70k
- AMD MI300X: $22k–30k (high VRAM advantage)
- Huawei Ascend 910C: $15k–25k (China market; export controls apply for international placement)

Chinese production ramping + AI stock crash creates AWS-style post-dot-com buying opportunities for hardware and DC space internationally.

## Scenarios for Regolith.com (Buy & Place Under Management in Arctic / Cheap-Power DCs)

| Scenario | Hardware | Capex (128 GPUs, indicative) | Annual Power (128 GPUs, ~200 kW IT, 70% util, $0.05/kWh) | Flexibility / Speed Notes | 2027-2030 Outlook |
|----------|----------|------------------------------|----------------------------------------------------------|---------------------------|-------------------|
| 1. Nvidia H200 / H100 Opportunistic | H200 preferred for VRAM | $3.2M–4.5M | ~$60k–90k | Fast secondary market; CUDA ecosystem mature for OSS abliterated | Prices continue softening; more reserved capacity; Rubin ramp may create further secondary |
| 2. AMD MI300X High-VRAM | MI300X 192GB | $2.8M–3.8M | ~$65k–95k | Strong for long-context KV; ROCm improving; TensorWave/Hot Aisle style providers | Further price compression; MI355X/MI455X successors; good for Arctic DCs |
| 3. Huawei Ascend 910C CANN | 910C 128GB | $1.9M–3.2M | ~$70k–100k (higher TDP) | Lowest capex; CANN software stack needs validation for abliterated OSS; export restrictions | Massive Chinese production ramp; huge discounts possible; international placement limited by controls |
| 4. Hybrid Nvidia + AMD | Mix H200 + MI300X | $3.0M–4.2M | ~$62k–92k | Diversified; best of both for cyber + decision models | Balanced as markets fragment |
| 5. Rent-First then Buy (Opportunistic) | Start on Hot Aisle / TensorWave / DePIN, buy secondary during dips | Initial low (rental) + $1M–2M opportunistic | Rental ~$2–3.5/GPU-hr → power + margin | Fastest agentic speed (hours); transition to owned in Arctic | Crash opportunities peak 2027; Chinese supply floods secondary by 2028-29 |
| 6. Full Arctic Owned (2027-28 Window) | Any of above placed in Iceland/Norway high-class DC | Same as above + colo/setup | Lowest long-term opex | Sub-day placement if capacity available; grid queues in Norway | Power advantage persists; DC space discounts post-crash |

**Annual power example (Scenario 1-2):** 200 kW IT × 0.7 util × 8760 h × PUE 1.1 × $0.05/kWh ≈ $67k. Extremely low vs US/EU industrial.

**Colocation / managed placement:** Arctic DCs offer high safety, renewable, low PUE. Wholesale colo often power-pass-through + base rate. Fast decisions possible via existing relationships or secondary capacity (vs new build months/years).

## Market Views: Current (Dec 2026) vs 2027-2030

| Period | Nvidia CUDA | AMD | Huawei CANN / Chinese | Arctic / Cheap Power DCs | Overall Opportunity for Regolith.com |
|--------|-------------|-----|------------------------|---------------------------|--------------------------------------|
| **Dec 2026 (Current)** | Secondary H100/H200 discounts appearing; B200 still premium; rental floors ~$1.7–3.5 | MI300X strong value ($1.71+ rental, ~$22-30k buy); high VRAM for long context | 910C ~$15-28k; rental in China very low; export barriers | Iceland/Norway power $0.04-0.07/kWh; capacity available but queues for large new | Post-crash opportunistic buying window open; agentic speed favors existing/secondary |
| **2027** | Further secondary as Rubin ramps; more reserved capacity | MI355X ramp; continued value | Massive 910C/950 production; discounts deepen | Grid expansions; more space available; power remains cheapest | Peak opportunity for owned Arctic clusters; Chinese supply accelerates discounts |
| **2028-2029** | Mature secondary market; possible further price drops | Strong competition; high VRAM advantage persists | Chinese hardware floods international secondary (where allowed); huge discounts | Power advantage structural; safety/high-class DCs preferred for UHNW | Owned clusters highly economic; Regolith.com settlement layer scales |
| **2030** | Next-gen (post-Rubin) creates more secondary | Multi-vendor standard | Dominant low-cost option in non-restricted markets | Arctic remains premium low-cost location | Fully agentic, multi-vendor owned + rented hybrid standard for cyber concierge |

**Key Takeaways for Regolith.com:**
- Capex for 1,000 concurrent: **$2M–4.5M** depending on vendor mix (opportunistic buy).
- Annual power in Arctic: **$60k–100k** — negligible vs hardware.
- Fastest path: Rent on vetted providers (Hot Aisle, TensorWave, etc.) while opportunistically buying secondary during AI stock crash dips and placing in Arctic managed DCs.
- Huawei CANN offers lowest capex but requires software validation and faces export limits.
- AMD high-VRAM excellent for long-context cyber models.
- Trajectory of Chinese production + crash creates AWS post-dot-com style opportunities through 2027-2029.

**Caution**: Always verify hardware authenticity, export compliance, content policies for abliterated models, and DC security. Regolith.com remains the BD/sales/KYC/settlement layer — not R&D or hardware operator.

See notes/cybersecurity-concierge-uhnw-gpu-depin.md for full context.
