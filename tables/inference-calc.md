# Private Inference Economics

## Hot Aisle AMD MI300X Pricing (Dec 8 2026)

| Config | Price | Notes |
|--------|-------|-------|
| 1x on-demand | $2.99 / GPU-hr | VM Small, Michigan |
| Larger (e.g. 8x) | ~$3.39 / GPU-hr | Bare metal options |
| Market context | Median ~$2.6-3.0 | Cheapest tracked ~$1.71 (other providers) |

Sources: gpueconomy.com, getdeploying.com, aicomputetracker.com, gpucompare.com.

## Kazakhstan Data Center Valley (Ekibastuz)

| Parameter | Value |
|-----------|-------|
| Target capacity | 1 GW |
| Power tariff (promoted) | $0.025 / kWh |
| PUE (target) | ~1.2 |
| First phase | 215 MW (reserved), 2027 start |
| Location | Next to GRES-1 (4,040 MW coal plant) |
| Investment estimates | $5B+ for phases |

Sources: Multiple official and press reports (lenergeek, capacityglobal, ministry statements Oct 2026).

## Illustrative Throughput

MI300X (192 GB HBM3, ~5.3 TB/s):

- Mid-size models (e.g. Qwen 32B 4-bit): 100+ tok/s single-stream reported in various benches.
- Batch / high concurrency: Thousands tok/s aggregate possible.
- Large models: Fits models that require multi-GPU on smaller cards.

Cost example (illustrative, not live quote):

- 1 GPU-hr at $2.99 ≈ 3,000-10,000+ tokens depending on model/quant/batch (highly variable).
- Power cost at $0.025/kWh is a fraction of US rates; enables competitive all-in for always-on private clusters.

## Use Case for UHNWIs

Always-available private inference (uncensored / abliterated Qwen, Gemma, etc.) without refusals common on closed APIs. Retention via exclusive access + low marginal cost at scale.

Targets in original thesis: 1000+ tps single-node, 100k tps clustered (achievable with optimized stacks and multi-node).
